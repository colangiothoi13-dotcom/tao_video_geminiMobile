import assert from 'node:assert/strict'
import {actors,expressions,byId,gestures,drawFrame} from '../lib_ep_v3/khach-moi.mjs'
import {drawFace} from './ve-o.mjs'
import {smooth,mix} from '../lib_ep_v3/xuong-nen.mjs'
import {demonstrate,touch} from './can-tay.mjs'
import {g,ink,mint,text,box,within,panel,badge,label,ramp} from './video-chung.mjs'

const PI=Math.PI
function center(x,y,z,cx,cy,paint){
  g.save();g.translate(x,y);g.scale(z,z);g.translate(-cx,-cy);paint();g.restore()
}
const captions=['Thả lỏng bàn tay','Đánh tay theo bước','Gập khuỷu, vung tay','Vung tay tăng tốc','Đánh tay khi lên bậc','Giữ nhịp đánh tay','Xòe ngón vẫy chào','Duỗi ngón trỏ','Tay theo lời nói','Ngửa lòng bàn tay','Nắm tay đối diện','Chìa tay làm hòa','Nắm tay kéo bạn dậy','Đập tay chào bạn']
const paired={battay:7,hoa:0,giup:1,ketban:6}
const movePages=['press','cup',...gestures].map((id,i)=>{
  const a=byId[id],actor=(i+6)%8,partner=paired[id]??((actor+1)%8)
  const name=a?.name??(i===0?'Bấm nút':'Nâng cốc')
  const frames=a?a.frames*Math.ceil(90/a.frames):180
  return {id,name,actor,partner,frames,description:captions[i-2],mid:a?Math.round(a.frames*.54):i===0?56:87,
    title:name+' · '+actors[actor]+(a?.pair?' và '+actors[partner]:'')}
})
assert.equal(movePages.length,16)
for(let i=0;i<8;i++)assert.equal(movePages.filter(a=>a.actor===i).length,2)
function subject(p,f){
  const {id,actor,partner}=p
  if(id==='cup'||id==='press'){
    const cup=id==='cup',s=touch(f,cup)
    const paint=()=>demonstrate(g,{actor,expression:0,gaze:'auto'},f,s,f>=50)
    const focus=ramp(f,7,41,cup?133:75,cup?164:107)
    return {paint,focus:[mix(76,cup?115-12*s.lift:132,focus),mix(-157,cup?-156-42*s.lift:-169,focus),mix(2.46,3.37,focus)],
      full:[60,-208,1.133],caption:s.stage}
  }
  const act=byId[id],n=act.frames,t=f%n
  const opts={partner}
  if(id==='dung')opts.gaze=[[0,-15],[24,-15],[49,33],[70,33],[89,14]]
  const pose=drawFrame(null,id,actor,t,opts)
  const {A,B}=pose.actor.points
  let [x,y]=B,k=4.1
  if(['di','chay','rut','thang','marathon'].includes(id)){
    x=400+(A[0]-400)*.34
    y=A[1]-28
    k=3.32
  }else if(act.pair){
    const pt=pose.partner.points.A
    x=(B[0]+pt[0])/2;y=(B[1]+pt[1])/2-9
    const width=Math.abs(pt[0]-B[0])
    k=3.08+1.58*smooth(1-width/139)
  }else if(id==='vay'){
    x=mix(553,B[0],.55);y=mix(293,B[1],.72);k=3.97
  }else if(id==='chi'){
    x=mix(547,B[0],.64)+13;y=B[1]-8;k=4.07
  }else{
    x-=18;y-=21;k=id==='dung'?4.73:4.22
  }
  return {paint:()=>drawFrame(g,id,actor,t,opts),focus:[x,y,k],full:[id==='chi'?435:400,id==='thang'?286:296,act.pair?1.04:id==='thang'?1.03:1.13],caption:p.description}
}
function hands(p,f){
  const {full,focus,paint,caption}=subject(p,f)
  const pair=!!byId[p.id]?.pair
  const w=602,h=678,film=593
  for(const side of [0,1]){
    const x=28+side*622
    panel(x,96,w,h)
    within(x,96,w,h,()=>{
      within(0,0,w,film,()=>{
        if(side){
          const a=g.createRadialGradient(w/2,film/2,30,w/2,film/2,439)
          a.addColorStop(0,'#fffef8');a.addColorStop(1,'#e0f1eb');box(0,0,w,film,a)
        }else if(p.id==='press'||p.id==='cup'){
          box(0,532,w,61,'#f4f6ed')
          box(0,531,w,1.5,'#d1e2d5')
          g.beginPath();g.ellipse(w/2-full[0]*full[2],film/2-full[1]*full[2],93,12,0,0,2*PI)
          g.fillStyle='#27485523';g.fill()
        }else box(0,film/2+(508-full[1])*full[2],w,1.5,'#dce8de')
        const [cx,cy,z]=side?focus:full
        center(w/2,film/2,z,cx,cy,paint)
        if(side){
          for(let dx of [-1,1])for(let dy of [-1,1]){
            const x=dx<0?22:w-22,y=dy<0?22:film-22
            g.strokeStyle='#44897691';g.lineWidth=3.5
            g.beginPath();g.moveTo(x-dx*20,y);g.lineTo(x,y);g.lineTo(x,y-dy*20);g.stroke()
          }
        }
      },0)
      box(0,film,w,1,'#cfdfd7')
      const tag=side?'CẬN TAY':'TOÀN THÂN'
      const size=side?111:135
      label(tag,22,film+27,mint,size)
      if(!side)badge(p.actor,size+48,film+42)
      const name=actors[p.actor]+(pair?'  +  '+actors[p.partner]:'')
      text(side?caption:name,size+(side?41:65),film+50,24,ink,'left',w-size-79)
    })
  }
}
export const handReel={id:'hand',title:'16 động tác và góc cận tay',heading:'16 ĐỘNG TÁC',file:'Xem-16-dong-tac-can-tay.mp4',pages:movePages,render:hands}
const facePages=expressions.slice(1).map((name,i)=>({name,key:i+1,frames:120,mid:i===6?40:56}))
function faces(p,f){
  for(let i=0;i<8;i++){
    const x=28+(i%4)*309,y=96+Math.floor(i/4)*348
    panel(x,y,297,332)
    within(x,y,297,332,()=>{
      within(0,0,297,279,()=>drawFace(g,i,p.key,f),0)
      box(0,279,297,1,'#dce9e0')
      g.font='bold 21px "Segoe UI"'
      const name=actors[i],w=g.measureText(name).width
      badge(i,148-w/2-11,305)
      text(name,160,313,21,ink,'center')
    })
  }
}
export const faceReel={id:'face',title:'11 biểu cảm của 8 nhân vật',heading:'11 BIỂU CẢM',file:'Xem-11-bieu-cam.mp4',pages:facePages,render:faces}
