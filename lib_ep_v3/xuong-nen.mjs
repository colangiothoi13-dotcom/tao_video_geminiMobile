import {preset,recipe,layers,find,ratios,brushes,PI,TAU,C,S,clamp,frac,smooth,cameraState} from '../xuong-nen/may.mjs'
import {nature} from '../xuong-nen/thien-nhien.mjs'
import {room,street,studio} from '../xuong-nen/khong-gian.mjs'
export * from '../xuong-nen/may.mjs'

const painters=[nature,street,room,studio]
const buffers=new WeakMap()
function buffer(g,create){
 const c=g.canvas
 let pad=buffers.get(c)
 if(!pad||pad.width!==c.width||pad.height!==c.height){
  if(create)pad=create(c.width,c.height)
  else if(c.ownerDocument){pad=c.ownerDocument.createElement('canvas');pad.width=c.width;pad.height=c.height}
  else pad=new c.constructor(c.width,c.height)
  buffers.set(c,pad)
 }
 return pad
}
export function dimensions(canvas){
 const H=canvas.width>canvas.height?784:960
 return {W:H*canvas.width/canvas.height,H,scale:canvas.height/H}
}
function light(b,id){
 const {g,cam,p,R,Q,H,W,box,oval,grad,glow,dot,T,night,late}=b
 const inside=find(id).group===2,lit=id==='rung'||id==='sao'
 if(late||night)box(0,0,W,H,grad(0,H,night?'#16246b14':'#ef734329',night?'#17144813':'#fabb6610',night?'#0e174417':'#90434926'))
 if(!night&&id!=='sao'){
  const x=W*.73-cam.travel*.27
  glow(x,inside?H*.23:H*.16,H*.43,late?'#ffac4c42':'#ffffd632')
  if(inside&&!late){
   b.path([[x-36,0],[x+42,0],[x-116,H],[x-505,H]],'#fffbd51c')
  }
 }
 if(p.ambient>0){
  const n=Math.floor(p.ambient*(night?.48:.25))
  for(let i=0;i<n;i++){
   const x=frac(R(i)+.017*S(T*.73+i)+Q(i+8)*T*.008-cam.travel*(.4+R(i+23))/W)*W
   const y=frac(R(i+153)-T*(night?.019:.028))*H
   const r=1+1.9*R(i+78),a=.46+.44*S(T*1.7+i*22)
   b.alpha(a,()=>{
    if(night&&lit)glow(x,y,r*6,'#fff980d7')
    dot(x,y,r,night?'#ffe389':'#fff9dc99')
   })
  }
 }
 const v=g.createRadialGradient(W*.5,H*.51,H*.31,W*.5,H*.51,Math.hypot(W,H)*.55)
 v.addColorStop(0,'#271b3e00');v.addColorStop(1,night?'#09082972':'#412b422d')
 box(0,0,W,H,v)
}
function paintScene(b,id,key,actor){
 if(key==='light')return light(b,id)
 painters[find(id).group](b,id,key)
 if(key==='mid'&&actor)actor({...b,id})
}
function drawLayer(g,p,t,key,W,H,actor){
 const l=p.layers[key]||{}
 g.save()
 const sc=(l.scale??100)/100
 g.translate(W/2+(l.x||0),H/2+(l.y||0))
 g.scale(sc,sc);g.translate(-W/2,-H/2)
 const b=brushes(g,p,t,W,H,l.z||0)
 if(find(p.id).group===4){
  const cut=p.id==='wipe',edge=cut?(W+310)*b.cam.u-155:W*p.split/100
  const part=(a,c,id)=>{if(c>a)b.clip(a,-1100,c-a,H+2200,()=>paintScene(b,id,key,actor))}
  part(-2300,edge,cut?p.second:p.first)
  part(edge,W+2300,cut?p.first:p.second)
  if(key==='fg'&&edge>=-196&&edge<W+196){
   if(cut)b.at(edge,H/2,1,()=>{
    b.box(-65,-1460,130,2920,'#503c39');b.box(-62,-1460,41,2920,'#80523d')
    for(let j=0;j<19;j++)b.line([[b.Q(j)*54,-880],[b.Q(j+2)*65,-100,b.Q(j+4)*54,970]],j%2?'#37272f8a':'#da864b4d',5)
    for(let j=0;j<18;j++)b.oval(53*b.Q(j),b.Q(j+53)*940,20,39,'#1d5146',b.Q(j))
   })
   else{b.box(edge-4,-800,8,H+1600,'#132c3977');b.box(edge-2,-800,4,H+1600,'#fff4d5')}
  }
 }else paintScene(b,p.id,key,actor)
 g.restore()
}
// Render into the full canvas. The caller owns character animation via opts.actor.
// opts.only emits a single transparent layer in the same coordinate system.
export function render(g,raw,t=0,opts={}){
 const p=recipe(raw),{W,H,scale}=dimensions(g.canvas)
 t=clamp(t,0,p.duration)
 const cam=cameraState(p,t,W,H)
 const keys=opts.only?[opts.only]:Object.keys(layers)
 g.save();g.resetTransform()
 if(opts.clear!==false)g.clearRect(0,0,g.canvas.width,g.canvas.height)
 for(const key of keys){
  if(!Object.hasOwn(layers,key)||p.layers[key]?.show===false)continue
  let blur=0
  if(p.cam==='rack'){
   const u=smooth((cam.u-.18)/.62)*p.strength/100
   blur={far:3.2,midbg:2.3,mid:6,floor:2,fg:0,light:0}[key]*(p.strength/100-u)+(key==='fg'?7*u:0)
  }
  if(key==='far')blur+=Math.max(0,p.haze-40)*.033
  if(blur>.22){
   const c=buffer(g,opts.createCanvas),q=c.getContext('2d')
   q.save();q.resetTransform();q.clearRect(0,0,c.width,c.height);q.scale(scale,scale)
   drawLayer(q,p,t,key,W,H,opts.actor);q.restore()
   g.save();g.filter='blur('+Math.max(.45,blur*scale).toFixed(2)+'px)'
   g.drawImage(c,0,0);g.restore()
  }else{
   g.save();g.scale(scale,scale);drawLayer(g,p,t,key,W,H,opts.actor);g.restore()
  }
 }
 g.restore()
 return cam
}
