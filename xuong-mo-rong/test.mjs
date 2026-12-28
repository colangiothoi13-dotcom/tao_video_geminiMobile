import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {actors,actions,expressions,drawFrame,render,places,defaults,ratios,clean} from '../lib_ep_v3/xuong-mo-rong.mjs'
import {drawFrame as sample} from '../lib_ep_v3/quay-mat-164.mjs'
import {baseIndex} from '../lib_ep_v3/khach-moi.mjs'
import {touch} from './can-tay.mjs'
const ctx=(w,h)=>createCanvas(w,h).getContext('2d')
const g=ctx(200,145)
g.scale(.25,.25)
let count=0,painted=0,pairs=0
assert.equal(actors[8],'Dâu')
assert.equal(clean({actor:8,partner:3}).actor,8)
assert.equal(clean({actor:3,partner:8}).partner,8)
assert.equal(clean({actor:8,partner:8}).partner,0)
for(const i of [6,7,8]){
  const partner=i===8?6:13-i
  for(const act of actions){
    for(let f=0;f<act.frames;f++){
      const opts={partner,flip:f%2===0}
      g.clearRect(0,0,800,580)
      const print=process.argv.includes('--full')||f%17===0||f===act.frames-1
      const a=drawFrame(print?g:null,act.id,i,f,opts)
      const v=sample(null,act.id,baseIndex(i),f,{...opts,partner:baseIndex(partner)})
      assert.equal(a.actor.character,i)
      if(act.pair){assert.equal(a.partner.character,partner);pairs++}
      v.actor.character=i
      if(v.partner)v.partner.character=partner
      assert.deepEqual(a,v,act.id+' @'+f)
      for(const pair of Object.values(a.actor.points))assert.ok(pair.every(Number.isFinite))
      count++
      if(print)painted++
    }
  }
}
console.log({actions:actions.length,count,painted,pairs})
for(const a of actions.filter(v=>v.pair))for(let i=0;i<actors.length;i++)for(let j=0;j<actors.length;j++)if(i!==j){
  const r=drawFrame(g,a.id,i,4,{partner:j,gaze:'glance'})
  assert.equal(r.actor.character,i)
  assert.equal(r.partner.character,j)
}
for(let i=0;i<actors.length;i++)for(let expression=1;expression<expressions.length;expression++)for(const gaze of [-90,-55,0,55,90]){
  const r=drawFrame(g,'dung',i,9,{expression,gaze})
  assert.equal(r.actor.face.key,expression)
  assert.equal(r.actor.face.yaw,gaze)
}
console.log('All pair assignments and expression signals OK')
for(let f=0;f<180;f++)for(const cup of [false,true]){
  const s=touch(f,cup)
  if(s.squeeze>0||s.lift>0)assert.deepEqual(s.tip,s.contact)
  if(s.lift>0)assert.equal(s.squeeze,1)
}
let tests=0
for(const [ratio,[w,h]] of Object.entries(ratios)){
  const g=ctx(w/5,h/5)
  for(let i=0;i<places.length;i++){
    const place=places[i],p={...defaults(place.id),ratio,actor:i%actors.length}
    for(const action of ['press','cup','chay','battay'])for(let f of [0,41,50,72,118,179]){
      const result=render(g,{...p,action,flip:f%2===0},f)
      if(action==='press')assert.equal(result.active,f>=50)
      if(result.pose?.locked){
        assert.deepEqual(result.tip,result.target)
        const [x,y]=result.tip
        assert.ok(x>0&&x<result.W&&y>0&&y<result.H)
      }
      tests++
    }
  }
}
console.log({places:places.length,tests,ratios:Object.keys(ratios)})
