// Render the local review reels. All drawings are native vectors from the user's V3 rig.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {fileURLToPath} from 'node:url'
import {once} from 'node:events'
import {spawn} from 'node:child_process'
import assert from 'node:assert/strict'
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {actors,actions,groups,drawFrame} from '../lib_ep_v3/khach-moi.mjs'
import {smooth} from '../lib_ep_v3/xuong-nen.mjs'

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const out=path.dirname(root),qa=path.join(os.tmpdir(),'hoi-que-xem-28')
fs.mkdirSync(qa,{recursive:true})
const W=1280,H=800,rate=30
const canvas=createCanvas(W,H),g=canvas.getContext('2d')
GlobalFonts.registerFromPath(path.join(root,'tap-01-noi-doi-cinema/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf'),'BeV')
const ink='#183834',gold='#f7c64c',mint='#147563',muted='#4e6b61',card='#fffef8'
const accents=['#147563','#a44d33','#1c63a1','#704b97','#af4264','#936117','#336c73']
const shirt=['#d4d6d4','#70b9e5','#ef6b91','#ffcc32','#4bae69','#b581cb','#31b7a7','#f68430','#ed354e']
const pad=(i,n=2)=>String(i).padStart(n,'0')
const ramp=(f,a,b,c,d)=>smooth((f-a)/(b-a))-smooth((f-c)/(d-c))
function box(x,y,w,h,c,r=0){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()
}
function text(s,x,y,sz,col=ink,align='left',max=999,style='bold'){
  const font=style==='title'?'800 '+sz+'px BeV':style+' '+sz+'px "Segoe UI", Arial'
  g.font=font;g.textAlign=align;g.fillStyle=col
  if(g.measureText(s).width>max)g.font=font.replace(sz+'px',Math.max(13,Math.floor(sz*max/g.measureText(s).width))+'px')
  g.fillText(s,x,y)
}
function within(x,y,w,h,fn,r=20){
  g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();g.translate(x,y);fn();g.restore()
}
function panel(x,y,w,h){
  box(x,y+3,w,h,'#cdded5',21);box(x,y,w,h,card,21)
}
function label(id,x,y,col=mint,width=48){
  box(x,y,width,30,'#e7f2eb',9);text(id,x+width*.5,y+21,16,col,'center',width-6)
}
function header(p,i,pages,f,title){
  box(0,0,W,H,'#e7efea');box(0,0,W,78,ink)
  box(29,18,48,43,gold,12);text(pad(p.num??i+1),53,48,22,ink,'center')
  text(p.name,96,51,32,card,'left',605,'title')
  text('HỘI NGƯỜI QUE',877,47,18,'#b9dcd0','right')
  box(899,25,1.5,28,'#497067')
  text(p.heading??title,922,47,19,'#ffdf84','left',190)
  text(pad(i+1,pages.length>99?3:2)+' / '+pad(pages.length),1249,48,20,card,'right')
  box(0,H-6,W,6,'#cadbd0');box(0,H-6,W*(i+(f+1)/p.frames)/pages.length,6,'#1e8675')
}
function badge(i,x,y){
  g.fillStyle=shirt[i];g.beginPath();g.arc(x,y,6.5,0,2*Math.PI);g.fill()
}
const order=[1,6,7,0,4,5,2,3]
const actorIndex=i=>order[i%8]
const partnerIndex=(a,i)=>a.id==='chambe'?3:actorIndex(i+1)
const catalog=[]
for(const [idx,name] of groups.entries()){
  const set=actions.map((a,i)=>({...a,i,actor:actorIndex(i),partner:partnerIndex(a,i)})).filter(a=>a.group===idx)
  const n=Math.ceil(set.length/6)
  for(let k=0;k<n;k++){
    const items=set.splice(0,Math.ceil(set.length/(n-k)))
    catalog.push({name,num:idx+1,items,frames:Math.max(86,...items.map(a=>a.frames)),title:name+' · '+items.map(a=>a.name).join(' / ')})
  }
}
assert.equal(catalog.flatMap(p=>p.items).length,164)
assert.equal(new Set(catalog.flatMap(p=>p.items.map(a=>a.id))).size,164)
assert.equal(catalog.reduce((n,p)=>p.frames+n,0),3210)
function gallery(p,f){
  const count=p.items.length,first=Math.ceil(count/2)
  for(const [i,a] of p.items.entries()){
    const second=i>=first,n=second?count-first:first
    const x=28+(3-n)*206+(second?i-first:i)*412,y=96+348*Number(second)
    panel(x,y,400,332)
    within(x,y,400,332,()=>{
      g.save();g.beginPath();g.rect(0,0,400,281);g.clip()
      box(0,257,400,1,'#e3ece5');g.translate(200,145)
      const k=small.has(a.id)?.46:.492
      g.scale(k,k);g.translate(-400,-290)
      drawFrame(g,a.id,a.actor,f%a.frames,{partner:a.partner})
      g.restore()
      box(0,281,400,1,'#dde7e0')
      label(pad(a.i+1,3),14,292,accents[p.num-1])
      text(a.name,73,314,21,ink,'left',224)
      const name=actors[a.actor]
      text(name,384,313,16,muted,'right',77)
    })
  }
}
const small=new Set(['nhay','loco','kexao','cung','chuyen','lao','bongro','caulong','vay','vo','leo','goi','tam','thang','ta'])
function manifest(reel){
  let n=0
  return reel.pages.map((p,i)=>{
    const a=n;n+=p.frames
    return {name:p.title??p.name,idx:i,first:a,end:n,frames:p.frames}
  })
}
function show(reel,i,f){
  const p=reel.pages[i]
  g.save();g.resetTransform();g.lineCap=g.lineJoin='round'
  header(p,i,reel.pages,f,reel.heading)
  reel.render(p,f,i)
  g.restore()
}
function samples(reel){
  const {id,pages}=reel
  const cols=id==='gallery'?4:3,w=id==='gallery'?468:448,h=w*.625
  const take=cols*3
  for(let j=0;j<pages.length;j+=take){
    const c=createCanvas(cols*w,Math.ceil(Math.min(take,pages.length-j)/cols)*h)
    const q=c.getContext('2d')
    for(let k=0;k<take&&k+j<pages.length;k++){
      const p=pages[j+k]
      show(reel,j+k,p.mid??Math.floor(p.frames*.5))
      q.drawImage(canvas,k%cols*w,Math.floor(k/cols)*h,w,h)
      fs.writeFileSync(path.join(qa,id+'-p'+(j+k+1)+'.jpg'),canvas.toBuffer('image/jpeg',94))
    }
    fs.writeFileSync(path.join(qa,id+'-'+(1+j/take)+'.jpg'),c.toBuffer('image/jpeg',92))
  }
  console.log(id,manifest(reel).at(-1).end,'frames',pages.length,'pages',qa)
}
async function encode(reel){
  const file=path.join(out,reel.file)
  if(fs.existsSync(file))throw Error('Tệp đã có sẵn '+file)
  const exe=path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
  const meta=path.join(qa,reel.id+'.ffmeta')
  const parts=manifest(reel)
  const keywords=[';FFMETADATA1','title=Hội Người Que · '+reel.title,'artist=Hội Người Que']
  for(const p of parts)keywords.push('[CHAPTER]','TIMEBASE=1/30','START='+p.first,'END='+p.end,'title='+p.name)
  fs.writeFileSync(meta,keywords.join('\n')+'\n')
  const proc=spawn(exe,['-hide_banner','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1280x800','-r','30','-i','pipe:0',
    '-f','ffmetadata','-i',meta,'-map','0:v:0','-map_metadata','1','-map_chapters','1','-an','-vf','scale=out_color_matrix=bt709,format=yuv420p',
    '-c:v','libx264','-threads','4','-preset','veryfast','-crf','16','-g','60','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',file],
    {windowsHide:true,stdio:['pipe','ignore','inherit']})
  const done=once(proc,'close')
  let count=0
  try{
    for(const [idx,p] of reel.pages.entries()){
      for(let f=0;f<p.frames;f++){
        show(reel,idx,f)
        const buffer=canvas.data()
        if(!proc.stdin.write(buffer))await once(proc.stdin,'drain')
        count++
      }
      console.log(reel.id,idx+1,p.name,count)
    }
  }finally{proc.stdin.end()}
  assert.equal((await done)[0],0)
  console.log('OK',reel.file,count,'frames',count/30,'s')
}
export {g,ink,gold,mint,muted,card,shirt,accents,text,box,within,panel,badge,label,pad,ramp,manifest,show,samples,encode,qa,out}
export const allMotions={id:'gallery',title:'164 động tác · 8 nhân vật',heading:'164 ĐỘNG TÁC',file:'Xem-164-dong-tac-8-nhan-vat.mp4',pages:catalog,render:gallery}
