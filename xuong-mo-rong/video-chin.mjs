import assert from 'node:assert/strict'
import {actors,actions,groups} from '../lib_ep_v3/khach-moi.mjs'
import cameras from './khung-9.json' with {type:'json'}
import {g,ink,mint,muted,text,box,within,panel,badge,pad,manifest} from './video-chung.mjs'
import {faceReel} from './video-dien.mjs'
import {drawCell} from './ve-o.mjs'

const sections=[...groups,'Tương tác','Biểu cảm']
const movements=[...actions,
  {id:'press',name:'Bấm nút',group:7,frames:180,mid:56},
  {id:'cup',name:'Nâng cốc',group:7,frames:180,mid:90}
].map((a,i)=>({...a,i,heading:sections[a.group].toUpperCase()}))
const expressions9=faceReel.pages.map(x=>({...x,group:8}))
const cast=(a,actor)=>({...a,actor,partner:(actor+1)%actors.length})
function grid(items,f,quick=false){
  for(const [slot,a] of items.entries()){
    const {actor,partner}=a
    const x=28+(slot%3)*412,y=91+Math.floor(slot/3)*232,frame=f%a.frames
    panel(x,y,400,221)
    within(x,y,400,221,()=>{
      within(0,0,400,190,()=>drawCell(g,a,actor,partner,frame),0)
      box(0,190,400,1,'#dce9e0')
      const who=actors[actor]
      if(quick){
        text(a.key?'MẶT':pad(a.i+1,3),19,212,14,mint)
        text(a.name,65,213,18,ink,'left',237)
        badge(actor,320,206)
        text(who,333,212,15,muted,'left',61)
      }else{
        const line=who+(a.pair?'  +  '+actors[partner]:'')
        g.font='bold 18px "Segoe UI", Arial'
        badge(actor,199-g.measureText(line).width/2,206)
        text(line,211,213,18,ink,'center')
      }
    })
  }
}
const each=(p,f)=>grid(actors.map((_,i)=>cast(p,i)),f)
export const nine={id:'nine',title:'9 nhân vật · 164 động tác và 2 tương tác',heading:'9 NHÂN VẬT',
  file:'Xem-9-nhan-vat-164-dong-tac-va-2-tuong-tac.mp4',pages:movements,render:each}
export const face9={id:'face9',title:'11 biểu cảm của 9 nhân vật',heading:'9 NHÂN VẬT',
  file:'Xem-11-bieu-cam-9-nhan-vat.mp4',pages:expressions9,render:each}

// The short tour assigns each action to a different lead. Fill the five spare
// slots on the last page with labelled portraits, never duplicate action IDs.
const short=[...movements,...[2,4,5,7,11].map((key,i)=>({...expressions9[key-1],i:166+i}))]
const pages=[]
for(let k=0;k<short.length;k+=9){
  const items=short.slice(k,k+9).map(cast)
  const name=[...new Set(items.map(a=>sections[a.group]))].join('  ·  ')
  pages.push({name,items,frames:Math.max(90,...items.map(a=>a.frames)),title:pad(pages.length+1)+' · '+name})
}
export const quick9={id:'quick9',title:'Xem nhanh · 9 ô cùng diễn',heading:'9 NHÂN VẬT',
  file:'Xem-nhanh-9-nguoi-que.mp4',pages,render:(p,f)=>grid(p.items,f,true)}
assert.equal(actors.length,9)
assert.equal(new Set(movements.map(a=>a.id)).size,166)
assert.equal(manifest(nine).at(-1).end,14523)
assert.equal(expressions9.length,11)
for(const a of actions)assert(cameras[a.id]?.[2]>0,a.id)
for(const p of pages){
  assert.equal(new Set(p.items.map(a=>a.actor)).size,9)
  assert(p.items.every(a=>a.frames<=p.frames))
}
