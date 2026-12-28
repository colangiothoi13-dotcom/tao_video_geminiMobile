import {drawFrame,baseIndex} from '../lib_ep_v3/khach-moi.mjs'
import {config} from '../hanh-dong-v3.mjs'
import {smooth,mix} from '../lib_ep_v3/xuong-nen.mjs'
import {demonstrate,touch} from './can-tay.mjs'
import cameras from './khung-9.json' with {type:'json'}
const PI=Math.PI,sin=Math.sin
const ramp=(f,a,b,c,d)=>smooth((f-a)/(b-a))-smooth((f-c)/(d-c))
const cues=[
  null,
  {start:4,peak:24,release:89,end:116,yaw:16,tilt:1},
  {start:12,peak:32,release:84,end:111,yaw:7,tilt:-4},
  {start:14,peak:41,release:88,end:116,yaw:12,tilt:6},
  {start:19,peak:28,release:77,end:108,yaw:8,tilt:-2},
  {start:12,peak:36,release:78,end:114,yaw:10,tilt:3},
  {start:10,peak:40,release:83,end:117,yaw:8,tilt:4},
  {start:10,peak:26,release:82,end:109,yaw:5,tilt:5},
  {start:13,peak:32,release:83,end:114,yaw:17,tilt:-2},
  {start:14,peak:33,release:86,end:114,yaw:6,tilt:2},
  {start:8,peak:38,release:89,end:117,yaw:7,tilt:6},
  {start:10,peak:28,release:92,end:116,yaw:9,tilt:-3}
]
export function drawFace(g,i,key,frame){
  const q=cues[key],t=frame-[2,0,4,1,3,5,0,3,2][i]
  const {start:a,peak:b,release:c,end:d}=q
  const env=ramp(t,a,b,c,d)
  const eye=ramp(t,a-4,b-6,c+1,d-4)
  const side=(i%4<2?1:-1)
  const base=config(baseIndex(i),1),target=config(baseIndex(i),key),f={}
  for(const k of ['open','brow','mouth','smile','tilt','quirk','lid','arch','wink','skew','teeth','round']){
    f[k]=mix(base[k]??0,target[k]??0,env)
  }
  f.look=(target.look||0)*eye+side*(key===1?32:10)*ramp(t,7,17,66,95)
  f.down=key===6?41*env:key===10?32*env:0
  // Leave room under Tép's fringe when the brows lift.
  if(i===3){
    f.brow=Math.min(f.brow,12)
    f.quirk*=.55
    if(key===4||key===11)f.tilt+=55*env
  }
  if(key===2)f.mouth*=.85+.15*Math.cos(t*.46)
  if(key===4)f.mouth*=1-.12*smooth((t-34)/27)
  if(key===7)f.wink=100*(ramp(t,24,29,45,52)+ramp(t,64,69,74,80))
  if(key===9)f.look+=22*env*sin(.22*t)
  if(key===10)f.open*=1-.99*ramp(t,49,61,70,88)
  if(key===11)f.mouth*=.91+.09*Math.cos(t*.26)
  if(![2,7,10].includes(key)){
    const blink=key===4?13:92-i%3*4
    f.open*=1-ramp(t,blink-2,blink,blink+1,blink+4)
  }
  const yaw=(key===8?-1:key===3?1:side)*q.yaw*(key===1?sin(t*PI/59):env)
  const bob=key===2?-3.3*env*sin(t*.47):key===4?-5*env:key===6?4*env:key===10?5*env:key===11?-3.4*env*sin(t*.26):0
  g.save();g.translate(148,148+bob);g.rotate((side*q.tilt*env)*PI/180)
  const scale=i===6?1.015:i===5?1.025:i===8?1.055:1.1
  g.scale(scale,scale);g.translate(-400,-198)
  drawFrame(g,'dung',i,(Math.max(0,t)+i*7)%90,{face:f,gaze:yaw})
  g.restore()
}

// The same 400 by 190 drawing is used for the MP4 and the enlarged viewer.
export function drawCell(g,a,actor,partner,frame){
  const {id}=a
  g.translate(200,95)
  if(a.key){
    g.scale(.625,.625);g.translate(-148,-130);drawFace(g,actor,a.key,frame)
  }else if(a.group===7){
    g.scale(.394,.394);g.translate(-60,205)
    g.beginPath();g.ellipse(0,0,87,11,0,0,2*Math.PI);g.fillStyle='#27485524';g.fill()
    demonstrate(g,{actor,expression:0,gaze:'auto'},frame,touch(frame,id==='cup'),frame>=50)
  }else{
    const [cx,cy,z]=cameras[id]
    g.scale(z,z);g.translate(-cx,-cy)
    drawFrame(g,id,actor,frame,{partner})
  }

}
