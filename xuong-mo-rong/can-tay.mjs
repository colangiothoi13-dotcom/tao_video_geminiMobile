import {body,pencil,solve,config} from '../hanh-dong-v3.mjs'
import {drawSide,faceSide,armTo,grip,between,easeIn as ease} from '../lib_ep_v3/goc-nghieng-tay.mjs'
import {turnHead} from '../lib_ep_v3/quay-mat-164.mjs'
import {baseIndex,costume} from '../lib_ep_v3/khach-moi.mjs'
import {mix} from '../xuong-nen/may.mjs'

const line='#262333',moss='#245265',cream='#fff0c6'
const ramp=(f,a,b,c,d)=>ease(f,a,b)-ease(f,c,d)
export function touch(f,cup){
  const approach=ramp(f,13,42,cup?135:74,cup?166:108)
  const squeeze=cup?ramp(f,42,53,123,135):ramp(f,42,50,64,74)
  const lift=cup?ramp(f,55,79,99,122):0
  const contact=cup?[111-13*lift,-158-48*lift]:[120+9*squeeze,-169]
  const ready=[5+19*ramp(f,4,14,17,28),-105-8*ramp(f,7,14,16,27)]
  const tip=between(ready,contact,approach)
  tip[1]-=12*Math.sin(approach*Math.PI)
  const hand=grip(tip,{kind:cup?'hold':'point',angle:mix(62,cup?0:3,approach),size:cup?1.12:1,close:squeeze})
  const stage=cup?(
    f<13?'Nhìn vào quai cốc':f<42?'Đưa tay tới':f<55?'Khép ngón vào quai':f<79?'Nhấc cốc':f<100?'Giữ cốc':f<123?'Đặt cốc xuống':f<135?'Mở ngón tay':'Rút tay'
  ):(
    f<13?'Nhìn vào nút':f<42?'Đưa ngón trỏ tới':f<50?'Nhấn nút':f<65?'Giữ nút':f<75?'Nhả nút':f<109?'Rút tay':'Nhìn kết quả'
  )
  return {cup,approach,squeeze,lift,contact,tip,hand,stage,locked:approach===1}
}

function stand(d,cup){
  const {oval,box,line:stroke}=d
  oval(151,-3,54,10,'#2420443b')
  box(110,-18,82,17,moss,7,line,3.8)
  box(133,-130,36,117,'#5495a4',6,line,4)
  box(137,-107,7,81,'#a7d5ce',3)
  box(150,-128,16,111,'#255368',3)
  box(94,-128,111,17,'#c8894b',7,line,4)
  stroke([103,-122],[193,-122],cream,3)
  if(cup)oval(149,-132,34,4,'#26324242')
}
function button(d,s,on){
  const {dot,oval,box,line:stroke}=d
  const x=s.contact[0]
  box(143,-216,51,87,'#265772',10,line,4)
  box(143,-216,33,82,'#4989a2',8,line,2)
  box(156,-208,10,7,cream,3)
  box(151,-144,31,6,line,2)
  box(x+3,-185,150-x,32,'#b93f32',4,line,3.7)
  oval(x+4,-169,5.5,16,'#ff6541',line,3)
  stroke([x+3,-178],[x+3,-174],'#ffcc83',2)
  dot(172,-173,11,line)
  dot(172,-173,7,on?'#b8ff85':'#7b8e96')
  dot(170,-176,2,cream)
  if(on){
    const h=d.g.createRadialGradient(172,-173,3,172,-173,24)
    h.addColorStop(0,'#daff88ab');h.addColorStop(1,'#b2ff7100')
    dot(172,-173,24,h)
  }
}
function mug(d,[x,y]){
  const {tr,path,oval,box,dot,line:stroke}=d
  tr(x,y,0,()=>{
    // Handle centreline goes exactly through local (0,0). Fingers wrap over its front.
    path([[19,-15],[-19/3,-18,-19/3,18,19,15]],line,10)
    path([[19,-15],[-19/3,-18,-19/3,18,19,15]],cream,5)
    box(13,-26,52,54,'#ffb737',10,line,3.5)
    path([[52,-25],[52,23,45,27,30,27],[58,34,65,22,65,15],[65,-26]],null,0,'#e1732d',true)
    oval(39,-25,26,5,cream,line,3.2)
    oval(39,-24,20,2.7,'#a75b37')
    stroke([20,-14],[20,-6],'#ffee9e',4)
    for(let n=0;n<6;n++)tr(39,2,n*60,()=>oval(0,-7,3.5,5,cream))
    dot(39,2,4,'#cc5a23')
  })
}
function curlOverHandle(d,s){
  // The back of the palm is already behind the handle. These arcs roll
  // from the outside of the porcelain into its opening during the squeeze.
  const k=s.squeeze
  if(k<=0)return
  d.tr(...s.contact,0,()=>{
    const tip=-5.2+9*k
    for(let i=2;i>=0;i--){
      const y=-3+i*5.9,x=tip-i*.92
      d.path([[-11,y],[-4,y-2.2,x-1.2,y-1.4,x,y+1.4*k]],'#141320',6.6)
      d.path([[-11,y-2.4],[-5,y-3.8,x-1,y-2.2]],'#534e5e',.95)
    }
    d.path([[-17,-5],[-13,-16,-5,-14,tip-1,-6]],'#141320',7.5)
    d.path([[-19,-8],[-12,-20,-5,-14,tip,-8]],'#554f60',1.1)
  })
}
export function demonstrate(g,p,f,s,on){
  const d=pencil(g),i=baseIndex(p.actor),pose=body(i,f/92)
  const {approach,contact,hand,cup,lift}=s
  const react=ease(f,51,66)-ease(f,105,139)
  pose.lean=1+7*approach-3*lift
  pose.tilt=2+6*ramp(f,5,23,47,67)-6*react+Math.sin(f*.12)*1.4
  pose.f={smile:23+react*43,open:72+react*20,brow:8+react*26,mouth:react*34,down:69*ramp(f,4,12,48,63)-react*35}
  if(p.expression)pose.f={...pose.f,...config(i,p.expression)}
  if(!p.expression)pose.f.open*=1-ramp(f,15,17,18,21)-ramp(f,119,121,122,125)
  const q=25+41*ramp(f,6,23,133,167)
  faceSide(pose,56)
  const yaw=Number.isFinite(p.gaze)?p.gaze:p.gaze==='front'?0:p.gaze==='glance'?q-56*react:q
  turnHead(pose,yaw,{look:p.expression?pose.f.look:mix(18,66,ramp(f,2,11,131,161))})
  costume(d,pose,p.actor)
  pose.B=[58+5*approach,-114+6*lift]
  pose.bE=[67,-158]
  pose.palms[1]=false
  const rest={kind:'hold',size:.74,angle:86+9*approach,close:.8}
  const offset=grip([0,0],rest).wrist
  const far=grip(pose.B.map((v,i)=>v-offset[i]),rest)
  const j=solve(pose)
  stand(d,cup)
  drawSide(d,pose,j,{hideArms:[0]})
  far.draw(d)
  if(!cup)button(d,s,on)
  armTo(d,j.a,hand,{len:62,bend:1})
  hand.back(d)
  if(cup)mug(d,contact)
  hand.front(d)
  if(cup)curlOverHandle(d,s)
  return {shoulder:j.a,wrist:hand.wrist,contact,tip:s.tip,locked:s.locked,head:j.H,yaw}
}
