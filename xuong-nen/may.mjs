// Coordinates for flat artwork are measured in a 960 unit high portrait frame.
// The perspective camera uses an XZ floor, positive Y above it, and looks down +Z.
export const groups=['Thiên nhiên','Phố làng','Nội thất','Giải thích','Chuyển cảnh']
export const sets=[
 ['sen','Bến sen',0,'dolly','morning','Cầu gỗ, đầm sen và thuyền nan'],
 ['pho','Phố đèn lồng',1,'arc','sunset','Hiên phố cổ, quầy hàng và giàn hoa giấy'],
 ['bep','Bếp nhà',2,'rack','noon','Bàn bếp, tủ chén và cửa sổ'],
 ['bien','Bờ biển',0,'slide','noon','Bãi cát, hải đăng và sóng vỗ'],
 ['lang','Đường làng',1,'dolly','morning','Cổng ngói, lũy tre và ruộng lúa'],
 ['lop','Lớp học',2,'arc','morning','Bảng phấn, bàn gỗ và cửa sổ'],
 ['rung','Rừng thông',0,'rise','night','Lều trại, lửa và đom đóm'],
 ['tram','Trạm xe buýt',1,'slide','sunset','Nhà chờ, vạch đường và xe ngang qua'],
 ['khach','Phòng khách',2,'out','sunset','Sofa, giá sách và đèn đọc'],
 ['doi','Đồi chè',0,'slide','morning','Luống chè, nhà gỗ và mây trôi'],
 ['sach','Thư viện',2,'rack','night','Kệ sách, bàn đọc và đèn bàn'],
 ['studio','Sàn mô hình',3,'arc','noon','Lưới phối cảnh và các khối hình học'],
 ['sao','Đài thiên văn',3,'rise','night','Các quỹ đạo và vòm sao'],
 ['wipe','Quét qua cảnh',4,'slide','morning','Thân cây gần máy che mép đổi cảnh'],
 ['split','Chia đôi cảnh',4,'static','noon','So sánh hai nơi trong một khung']
].map(([id,name,group,cam,light,description])=>({id,name,group,cam,light,description}))
export const layers={far:'Hậu cảnh xa',midbg:'Cảnh phía sau',floor:'Mặt đất & sàn',mid:'Vùng hành động',fg:'Tiền cảnh',light:'Ánh sáng & hạt'}
export const cameras={static:'Máy tĩnh',slide:'Trượt ngang',rise:'Trượt dọc',dolly:'Tiến gần',out:'Lùi xa',arc:'Vòng cung',rack:'Chuyển nét'}
export const times={morning:'Sớm',noon:'Trưa',sunset:'Chiều',night:'Tối'}
export const ratios={'9:16':[1080,1920],'16:9':[1920,1080],'1:1':[1080,1080]}
export const find=id=>sets.find(s=>s.id===id)||sets[0]
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
export function preset(id){
 const s=find(id)
 return {v:1,id:s.id,ratio:'9:16',cam:s.cam,light:s.light,duration:6,strength:65,reverse:false,
  horizon:44,zoom:100,pan:0,tilt:0,depth:100,haze:32,ambient:70,seed:5,
  first:'sen',second:'pho',split:50,layers:{},actor:-1,ax:0,az:0,yaw:45,size:100}
}
export function recipe(raw={}){
 const p=preset(raw?.id)
 for(const [key,lo,hi] of [['duration',1,60],['strength',0,100],['horizon',28,67],['zoom',82,150],
 ['pan',-240,240],['tilt',-170,170],['depth',35,135],['haze',0,100],['ambient',0,100],['seed',0,999],
 ['split',10,90],['actor',-1,5],['ax',-350,350],['az',-155,290],['yaw',-90,90],['size',45,145]]){
  if(Number.isFinite(raw?.[key]))p[key]=clamp(raw[key],lo,hi)
 }
 p.actor=Math.trunc(p.actor);p.duration=Math.round(p.duration);p.seed=Math.trunc(p.seed)
 for(const [k,map] of Object.entries({light:times,cam:cameras,ratio:ratios}))if(Object.hasOwn(map,raw?.[k]))p[k]=raw[k]
 for(const k of ['first','second'])if(sets.some(s=>s.id===raw?.[k]&&s.group!==4))p[k]=raw[k]
 p.reverse=raw?.reverse===true
 for(const k of Object.keys(layers)){
  const v=raw?.layers?.[k]
  if(!v)continue
  const num=(x,a,b,d=0)=>Number.isFinite(x)?clamp(x,a,b):d
  p.layers[k]={x:num(v.x,-450,450),y:num(v.y,-350,350),z:k==='light'?0:num(v.z,-145,360),scale:num(v.scale,60,180,100),show:v.show!==false}
 }
 return p
}
export const PI=Math.PI,S=Math.sin,C=Math.cos,TAU=PI*2
export const mix=(a,b,k)=>a+(b-a)*k
export const frac=x=>x-Math.floor(x)
export const rand=(x,seed=1)=>frac(S(x*57.31+13.8*seed)*13175.739)
export const hash=(x,seed=1)=>rand(x,seed)*2-1
export const smooth=u=>clamp(u)**2*(3-2*clamp(u))
export function tint(a,b,k){
 const f=v=>parseInt(v.slice(1),16)
 const h=f(a),l=f(b)
 return '#'+[16,8,0].map(i=>Math.round(mix(h>>i&255,l>>i&255,clamp(k))).toString(16).padStart(2,'0')).join('')
}
const skies={
 morning:['#68c7d6','#ffe8af','#fff7c9','#a4cfc2','#69aa9e','#41889a','#385866'],
 noon:['#499ee3','#c4f3f4','#fffde3','#9dcace','#79bd9a','#38a8c8','#314961'],
 sunset:['#8477ae','#ffb47a','#fff2b0','#d99f85','#ae7474','#957885','#553954'],
 night:['#121f4d','#526692','#fff3bb','#4d6288','#304c70','#2c4e70','#172846']
}
export function cameraState(p,t,W=540,H=960,planeShift=0){
 const u=smooth(p.reverse?1-t/p.duration:t/p.duration), n=p.strength/100
 const a=p.cam==='arc'?(u-.5)*(10+15*n)*n*PI/180:0
 const travel=p.pan+(p.cam==='slide'?(u-.5)*300*n:0)
 const rise=p.tilt+(p.cam==='rise'?(u-.5)*200*n:0)
 const d=920-((p.cam==='out'?1-u:p.cam==='dolly'?u:0)-(['out','dolly'].includes(p.cam)?.33:0))*280*n
 const y0=H*p.horizon/100, f=920*p.zoom/100
 function point(x=0,y=0,z=0){
  z+=planeShift
  const depth=d+z*C(a)+x*S(a),scale=f/Math.max(50,depth)
  return {x:W/2+scale*(x*C(a)-z*S(a)-travel),y:y0+scale*(290+rise-y),s:scale,depth}
 }
 return {u,point,travel,rise,d,f,y0,angle:a,W,H}
}
export function brushes(g,p,t,W,H,planeShift=0){
 const cam=cameraState(p,t,W,H,planeShift),{point}=cam
 const [top,bottom,sun,mist,hill,sea,ink]=skies[p.light],night=p.light==='night',late=p.light==='sunset'
 const R=(i)=>rand(i,p.seed),Q=i=>2*R(i)-1
 const k=p.depth/100,T=t*p.ambient/70
 g.lineCap='round';g.lineJoin='round'
 function paint(fill,stroke,w=1){
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke&&w>0){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
 }
 function box(x,y,w,h,col,r=0,stroke,wid=1.6){g.beginPath();g.roundRect(x,y,w,h,Math.max(0,r));paint(col,stroke,wid)}
 function oval(x,y,rx,ry,col,rot=0,stroke,wid=1.4){g.beginPath();g.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);paint(col,stroke,wid)}
 const dot=(x,y,r,col)=>oval(x,y,r,r,col)
 function path(pts,col,stroke,w=1){
  g.beginPath();g.moveTo(...pts[0])
  for(const a of pts.slice(1)){if(a.length===2)g.lineTo(...a);else if(a.length===4)g.quadraticCurveTo(...a);else g.bezierCurveTo(...a)}
  if(col)g.closePath();paint(col,stroke,w)
 }
 const line=(pts,col,w)=>path(pts,null,col,w)
 function grad(y,h,...colors){
  const b=g.createLinearGradient(0,y,0,y+h)
  colors.forEach((c,i)=>b.addColorStop(i/(colors.length-1),c));return b
 }
 function glow(x,y,r,col){
  const b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,col);b.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,b)
 }
 function at(x,y,s,fn,a=0,sy=s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,sy);fn();g.restore()}
 function alpha(m,fn){g.save();g.globalAlpha*=clamp(m);fn();g.restore()}
 function clip(x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
 function plane(z,fn){
  const o=point(0,290,z*k)
  at(o.x,o.y,o.s*(920+z*k)/920,()=>{g.translate(0,-430);fn()})
 }
 function sprite(x,z,fn,s=1,y=0){
  const o=point(x,y,z)
  if(o.depth>100)at(o.x,o.y,o.s*s,fn)
 }
 const xy=([x,y,z])=>{const a=point(x,y,z);return [a.x,a.y]}
 function poly(arr,fill,str,w){path(arr.map(xy),fill,str,w)}
 const ground=(arr,fill,str,w)=>poly(arr.map(([x,z])=>[x,0,z]),fill,str,w)
 function block(x,y,z,w,h,d,c,stroke){
  const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2
  const a0=[x0,y,z0],a1=[x1,y,z0],a2=[x1,y,z1],a3=[x0,y,z1]
  const up=([u,v,j])=>[u,v+h,j],b0=up(a0),b1=up(a1),b2=up(a2),b3=up(a3)
  const l=tint(c,'#251d33',.24),b=tint(c,'#fff2c4',.25)
  const eye=cam.travel*C(cam.angle)-cam.d*S(cam.angle)
  if(eye<x0)poly([a3,a0,b0,b3],l,stroke,1.3)
  if(eye>x1)poly([a1,a2,b2,b1],l,stroke,1.3)
  if(y>290+cam.rise)poly([a0,a1,a2,a3],l,stroke,1)
  poly([a0,a1,b1,b0],c,stroke,1.25)
  if(y+h<=290+cam.rise)poly([b0,b1,b2,b3],b,stroke,1.2)
 }
 function shadow(x,z,r=60,h=1){
  const a=point(x,0,z)
  at(a.x,a.y,a.s,()=>{
   const len=(late?1.15:.7)*h
   oval(-r*len*.55,4,r*(len+.75),r*.20,'#37233129',-.06)
   oval(0,1,r*.85,r*.15,'#271d3226')
   oval(0,1,r*.59,r*.09,'#190f2515')
  })
 }
 const fog=(c,a=1)=>tint(c,bottom,clamp(p.haze*.009*a))
 const color=c=>night?tint(c,'#172950',.65):late?tint(c,'#ee8050',.14):c
 return {g,p,t,T,W,H,R,Q,k,night,late,top,bottom,sun,mist,hill,sea,ink,cam,point,box,oval,dot,line,path,grad,glow,at,alpha,clip,plane,sprite,xy,poly,ground,block,shadow,fog,color}
}
