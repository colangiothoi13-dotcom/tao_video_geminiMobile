import {createCanvas} from '@napi-rs/canvas'
import {places} from '../lib_ep_v3/xuong-mo-rong.mjs'
import {preset,recipe,brushes,render as renderOld,groups,cameras,times,smooth,frac} from '../lib_ep_v3/xuong-nen.mjs'
import {setDesign,foreground} from './bo-canh.mjs'
import {ink,mint,muted,text,box,within,panel,label,g} from './video-chung.mjs'
const wide=createCanvas(912,513),vertical=createCanvas(288,512)
const options={
  vuon:['arc','Tưới nước cho hai luống cây',55],
  ga:['slide','Tàu tiến vào sân ga',42],
  ca:['dolly','Hai luồng bọt khí nổi lên',57],
  banh:['dolly','Lò sáng lên, bánh mì nở dần',40],
  cho:['out','Những dãy đèn giấy sáng lên',49],
  thu:['slide','Băng chuyền đưa các kiện hàng qua quầy',52],
  rap:['dolly','Khinh khí cầu lướt qua màn chiếu',50],
  gio:['arc','Kim đồng hồ, bánh răng và quả lắc cùng chạy',37]
}
const tags={bep:'Bàn bếp, giá đĩa và khung cửa sổ',tram:'Mái che, vạch đường và xe buýt',studio:'Sàn lưới, khối hộp và quả cầu'}
const order=['vuon','ga','ca','banh','cho','thu','rap','gio','sen','bien','rung','doi','lang','pho','tram','bep','lop','khach','sach','studio','sao']
const pages=order.map(id=>{
  const place=places.find(a=>a.id===id),newScene=!!options[id]
  const [cam,caption,strength]=options[id]??[place.cam,tags[id]??place.description,53]
  return {id,name:place.name,light:place.light,newScene,cam,caption,strength,group:newScene?'Nền tương tác':groups[place.group],frames:newScene?150:120,mid:newScene?112:69}
})
function location(c,p,f){
  const g=c.getContext('2d'),t=f/30
  const tall=c.width<c.height
  const cfg=recipe({...preset(p.newScene?'sen':p.id),duration:p.frames/30,light:p.light,ratio:tall?'9:16':'16:9',cam:p.cam,
    strength:p.strength,ambient:79,haze:31,seed:8,reverse:['thu','doi'].includes(p.id)})
  if(!p.newScene){
    renderOld(g,cfg,t,{createCanvas})
    return
  }
  const H=tall?960:883,W=H*c.width/c.height
  cfg.horizon=tall?46:48
  if(p.id==='ga'||p.id==='gio')cfg.horizon=tall?47:50
  g.save();g.resetTransform();g.clearRect(0,0,c.width,c.height);g.scale(c.height/H,c.height/H)
  const b=brushes(g,cfg,t,W,H)
  const age=Math.max(0,t-.75),on=smooth(age/.53)
  setDesign(b,p.id,{age,on,active:age>0})
  foreground(b,p.id)
  if(b.night||b.late)b.box(0,0,W,H,b.night?'#2517690a':'#f39a4e0c')
  const rad=g.createRadialGradient(W/2,H*.45,H*.26,W/2,H*.5,Math.hypot(W,H)*.6)
  rad.addColorStop(0,'#130c2c00');rad.addColorStop(1,b.night?'#170c3960':'#2c183a31')
  b.box(0,0,W,H,rad)
  for(let i=0;i<38;i++){
    const x=frac(b.R(i)+.01*Math.sin(t+i)+.006*b.Q(i)*t)*W
    const y=frac(b.R(i+27)-.022*t)*H
    b.alpha(.26+.18*Math.sin(i+t*2),()=>b.dot(x,y,1.2+1.6*b.R(i+3),'#fffacf'))
  }
  g.restore()
}
function bg(p,f){
  for(const [c,x,ratio,orientation] of [[wide,28,'16:9','Khung ngang'],[vertical,964,'9:16','Khung dọc']]){
    const w=c.width
    location(c,p,f)
    panel(x,96,w,576)
    within(x,96,w,576,()=>{
      label(ratio,19,17,mint,62)
      text(orientation,96,40,21)
      if(c===wide)text(p.group,w-22,39,19,muted,'right')
      g.drawImage(c,0,63)
    })
  }
  panel(28,690,1224,84)
  const itemX=51
  label(times[p.light].toUpperCase(),itemX,717,mint,100)
  text(p.caption,itemX+119,741,23,ink,'left',790)
  const cam=cameras[p.cam]
  g.font='bold 19px "Segoe UI"'
  const x=1226-g.measureText(cam).width
  box(x-51,723,19,16,muted,3)
  g.beginPath();g.moveTo(x-30,728);g.lineTo(x-21,723);g.lineTo(x-21,739);g.lineTo(x-30,734);g.closePath();g.fillStyle=muted;g.fill()
  text(cam,1226,738,19,muted,'right')
}
export const bgReel={id:'bg',title:'21 bối cảnh 2.5D',heading:'21 BỐI CẢNH',file:'Xem-21-boi-canh-2.5D.mp4',pages,render:bg}
