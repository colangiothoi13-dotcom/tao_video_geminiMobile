import {actions,byId,actors,expressions,drawFrame} from './khach-moi.mjs'
import {pencil} from '../hanh-dong-v3.mjs'
import {camera,frameHands,easeIn as ease} from './goc-nghieng-tay.mjs'
import {sets,clamp,smooth,dimensions,brushes,recipe,preset,ratios,times,cameras,frac} from './xuong-nen.mjs'
import {nature} from '../xuong-nen/thien-nhien.mjs'
import {room,street,studio} from '../xuong-nen/khong-gian.mjs'
import {locations,setDesign,foreground,item} from '../xuong-mo-rong/bo-canh.mjs'
import {demonstrate,touch} from '../xuong-mo-rong/can-tay.mjs'

export {actions,byId,actors,expressions,drawFrame,ratios,times}
export const places=[...locations,...sets.filter(s=>s.group!==4).map(s=>({...s,effect:'Bật đèn đứng',prop:'none'}))]
export const props={plant:'Chậu hoa',case:'Va li',box:'Bưu kiện',none:'Ẩn đạo cụ'}
export const shots={auto:'Tự cắt cận',wide:'Toàn cảnh',detail:'Cận bàn tay'}
export const followShots={wide:'Toàn cảnh',both:'Cận hai tay',armA:'Bám tay A',armB:'Bám tay B'}
export const moves=Object.fromEntries(Object.entries(cameras).filter(([k])=>k!=='rack'))
export const states={auto:'Theo hành động',on:'Luôn bật',off:'Luôn tắt'}
export const getPlace=id=>places.find(s=>s.id===id)||places[0]
export function defaults(id){
  const a=getPlace(id)
  return {version:1,id:a.id,actor:6,partner:7,action:'press',expression:0,gaze:'auto',ratio:'9:16',flip:false,
    cam:'arc',light:a.light,strength:41,shot:'auto',effect:'auto',prop:a.prop,x:-58,z:0,px:-193,pz:18,
    size:105,visible:true,fg:true,ambient:46,seed:5}
}
export function clean(raw={}){
  const p=defaults(raw.id)
  const options={ratio:ratios,light:times,cam:moves,effect:states,prop:props,shot:{...shots,...followShots}}
  for(const [k,o] of Object.entries(options))if(typeof raw[k]==='string'&&Object.hasOwn(o,raw[k]))p[k]=raw[k]
  for(const [k,l,r] of [['x',-560,560],['z',-155,230],['px',-630,630],['pz',-140,290],['size',55,130],['strength',0,100],['ambient',0,100],['actor',0,actors.length-1],['partner',0,actors.length-1],['expression',0,expressions.length-1],['seed',0,999]]){
    if(Number.isFinite(raw[k]))p[k]=Math.round(clamp(raw[k],l,r))
  }
  if(p.actor===p.partner)p.partner=(p.actor+1)%actors.length
  for(const k of ['fg','visible','flip'])if(typeof raw[k]==='boolean')p[k]=raw[k]
  if(['auto','front','glance'].includes(raw.gaze)||Number.isFinite(raw.gaze)&&Math.abs(raw.gaze)<=90)p.gaze=raw.gaze
  if(typeof raw.action==='string'&&(Object.hasOwn(byId,raw.action)||['press','cup'].includes(raw.action)))p.action=raw.action
  if(!demo(p.action)&&!Object.hasOwn(followShots,p.shot))p.shot='wide'
  if(demo(p.action)&&!Object.hasOwn(shots,p.shot))p.shot='auto'
  return p
}
export const demo=act=>['press','cup'].includes(act)
export const frameCount=p=>demo(p.action)?180:byId[p.action].frames
function power(p,f){
  const auto=p.effect==='auto',linked=p.visible&&p.action==='press'
  const active=auto?(linked?f>=50:true):p.effect==='on'
  const age=active?(auto&&linked?(f-50)/30:3+f/30):0
  return {active,age,on:active?smooth(age/.38):0}
}
function lamp(b,power){
  const {box,oval,glow,shadow,at,line,path,sprite,W}=b
  const {active}=power, steel='#293747'
  shadow(191,175,64)
  sprite(191,175,()=>{
    box(-3,-462,13,454,steel,6)
    oval(0,-9,44,11,steel)
    line([[0,-428],[0,-538,-111,-551,-99,-448]],steel,10)
    if(active){
      path([[-144,-429],[-51,-429],[134,-12],[-289,-12]],'#ffeba45e')
      glow(-99,-436,203,'#ffd974e6')
    }
    oval(-99,-430,23,25,active?'#ffffbc':'#b4b9b2',0,steel,3)
    path([[-153,-434],[-124,-509,-73,-509,-46,-434]],'#368781',steel,5)
  })
}
function finish(b){
  const {W,H,g,night,late,box,dot,alpha,glow,cam,p,T,R,Q}=b
  if(night||late)box(-200,-300,W+400,H+600,night?'#14176619':'#f29a3e11')
  const fog=g.createRadialGradient(W/2,H*.47,H*.24,W/2,H*.47,Math.hypot(W,H)*.59)
  fog.addColorStop(0,'#24182e00');fog.addColorStop(1,night?'#0e112961':'#552f472e')
  box(0,0,W,H,fog)
  for(let j=0;j<.46*p.ambient;j++){
    const x=frac(R(j)+.027*Math.sin(T*.5+j)+Q(j+9)*.005*T-cam.travel*.6/W)*W
    const y=frac(R(j+42)-T*.009)*H
    alpha(.31+.23*Math.sin(j+T*1.3),()=>dot(x,y,1.3+R(j+27)*2.4,night?'#ffda89':'#fffad6'))
  }
}
// Output is deterministic for frame f. Hit boxes are in logical pixels, independent of export resolution.
export function render(g,raw,frame=0){
  const p=clean(raw),place=getPlace(p.id),isNew=place.group===undefined
  const n=frameCount(p),f=((Math.floor(frame)%n)+n)%n,t=f/30,fx=power(p,f)
  const {W,H,scale}=dimensions(g.canvas)
  const scene=recipe({...preset(isNew?'sen':p.id),...p,id:isNew?'sen':p.id,duration:Math.max(1,Math.round(n/30)),
    horizon:H===960?46:42,zoom:100,pan:0,tilt:0})
  const b=brushes(g,scene,t,W,H),{point,at}=b
  const isDemo=demo(p.action),cup=p.action==='cup'
  const act=byId[p.action],pair=!!act?.pair
  const arm=isDemo?touch(f,cup):null
  const o=point(p.x,0,p.z),sign=p.flip?-1:1
  const size=p.size/100*(isDemo?1.08:Math.min(1.07,W/(pair?797:588)))
  const k=o.s*size
  const project=([x,y])=>[o.x+sign*k*x,o.y+k*y]
  const center=[W/2,H/2],wide={x:center[0],y:center[1],scale:1}
  let tight=wide,crop=0
  if(isDemo&&p.visible&&p.shot!=='wide'){
    const [cx,cy]=arm.contact
    const detail=p.shot==='detail', w=detail?82:99
    const x=107+(cx-(cup?111:120))*.55,y=-162+(cy+(cup?158:169))*.65
    tight=frameHands([project([x-w,y-65]),project([x+w,y+65])],{width:W,height:H,margin:7,safeWidth:.96,safeHeight:.66})
    crop=p.shot==='detail'?1:ease(f,14,34)-ease(f,cup?132:74,cup?156:96)
  }
  if(!isDemo&&p.visible&&p.shot!=='wide'){
    // V3's joint data already includes the horizontal flip and the action scale.
    const pts=drawFrame(null,p.action,p.actor,f,p).actor.points
    const track=p.shot==='both'?['A','B']:[p.shot==='armA'?'A':'B']
    const targets=track.map(key=>project([sign*(pts[key][0]-400),pts[key][1]-508]))
    tight=frameHands(targets,{width:W,height:H,margin:74*k,safeWidth:.9,safeHeight:.69})
    tight.scale=clamp(tight.scale,1,4)
    crop=1
  }
  const hits=[],result={frame:f,length:n,stage:arm?.stage??act?.name,active:fx.active,W,H,hits,zoom:1}
  g.save()
  g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.scale(scale,scale)
  g.lineCap=g.lineJoin='round'
  camera(pencil(g),wide,tight,crop,view=>{
    const screen=([x,y])=>[center[0]+view.s*(x-view.x),center[1]+view.s*(y-view.y)]
    result.zoom=view.s
    function zone(key,pt,w,h,z){
      const [x,y]=screen(pt)
      hits.push({key,x,y,w:w*view.s,h:h*view.s,z})
    }
    const old=()=>[nature,street,room,studio][place.group]
    if(isNew)setDesign(b,p.id,fx)
    else{
      for(const layer of ['far','midbg','floor','mid'])old()(b,p.id,layer)
      if(p.effect!=='auto'||p.visible&&p.action==='press'){
        lamp(b,fx)
        const shade=point(92,450,175)
        zone('light',[shade.x,shade.y],90,102,175)
      }
    }
    const prop=()=>{
      if(p.prop==='none')return
      item(b,p.prop,p.px,p.pz)
      const a=point(p.px,0,p.pz),h={plant:160,case:122,box:78}[p.prop]*a.s
      zone('prop',[a.x,a.y-h/2],105*a.s,h,p.pz)
    }
    const actor=()=>{
      if(!p.visible)return
      if(isDemo)b.shadow(p.x,p.z,65*size)
      at(o.x,o.y,k,()=>{
        if(isDemo){
          g.scale(sign,1)
          result.pose=demonstrate(g,p,f,arm,fx.active)
          const [x,y]=project(arm.contact)
          result.target=screen([x,y])
          result.tip=screen(project(arm.tip))
          if(!cup)zone('light',project([152,-171]),96*k,108*k,p.z)
        }else{
          g.translate(-400,-508)
          result.pose=drawFrame(g,p.action,p.actor,f,p)
        }
      })
      zone('actor',project([0,-202]),(pair?555:210)*k,430*k,p.z)
    }
    if(p.pz>=p.z){prop();actor()}else{actor();prop()}
    if(p.fg){if(isNew)foreground(b,p.id);else old()(b,p.id,'fg')}
    finish(b)
  },center)
  g.restore()
  return result
}
