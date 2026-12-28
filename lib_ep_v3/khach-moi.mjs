// Optional casting adapter. V3 still owns the timing, joints, gaze and draw order.
import * as V from '../hanh-dong-v3.mjs'
import * as gaze from './quay-mat-164.mjs'
import {angledHead,grip,armTo} from './goc-nghieng-tay.mjs'

export const actors=[...V.cast.map(c=>c.name),'Mây','Bắp','Dâu']
export const expressions=['Theo động tác','Bình thản','Cười lớn','Nghi ngờ','Ngạc nhiên','Giận','Buồn','Nháy mắt','Liếc mắt','Căng thẳng','Buồn ngủ','Phấn khích']
export const {actions,byId,groups}=V
const ink='#110f19',copper='#80382c',plum='#292442'
export function baseIndex(i,avoid=-1) {
  if(!Number.isInteger(i)||i<0||i>=actors.length)throw RangeError('Mã diễn viên phải từ 0 đến '+(actors.length-1))
  return i<6?i:[[0,3,2][i-6],0,3,2].find(v=>v!==avoid)
}

// Dâu's two buns travel around the back of her head. The distant bun
// disappears behind the skull, without flipping the whole hairstyle at zero.
const hair='#552a3b',shine='#9a5360'
function buns(d,side,tilt){
  const {tr,oval,path}=d
  for(const dir of [-1,1]){
    const near=(1-dir*side)*.5
    const x=dir*(76-22*side*side)-side*44
    const y=-55-10*dir*side+tilt*dir*.17
    const s=.66+.55*near
    tr(x,y,dir*(17+tilt*.24),()=>{
      oval(0,0,34,32,hair,ink,5)
      path([[-22,-6],[-18,-21,1,-26,10,-18]],shine,6)
      path([[1,18],[17,20,25,6,19,-3]],'#381d32',4)
      oval(-dir*17,20,16,8,'#81d470',ink,3.2,dir*.7)
    },s)
  }
}
function fringe(d,side){
  const {tr,path,oval,dot}=d
  const part=side*40,left=-19+27*side,right=-19-27*side
  path([[-86,left],[-91,-63,-56,-92,-1,-93],[54,-94,93,-59,86,right],
    [73,right-14,part+28,-55,part+11,-66],[part+12,-52,part-5,-46,part-18,-50],
    [part-13,-54,part-12,-58,part-15,-65],[-57,-52,-74,left-13,-86,left]],ink,4.7,hair,true)
  path([[-48+10*side,-65],[-39+10*side,-73,-27+10*side,-76,-18+10*side,-77]],shine,5)
  const x=39+side*23
  tr(x,-67+side*11,side*22,()=>{
    path([[0,1],[-15,4,-20,-4,-20,-13],[-8,-15,1,-9,0,1]],ink,2.8,'#9ce061',true)
    path([[0,1],[-3,-9,7,-19,19,-16],[21,-6,12,5,0,1]],ink,2.8,'#56bd73',true)
    dot(0,2,5.2,'#ffcf53',ink,2.5)
  })
  for(const dir of [-1,1]){
    const x=dir*35*(1-.58*side*side)+side*45
    const v=Math.max(0,Math.min(1,(.88-dir*side)*4.3))
    if(v>0)tr(x,16,0,()=>{
      oval(0,0,11,5,'#f88e7180')
      for(const [xx,yy] of [[-5,0],[0,-2],[5,1]])dot(xx,yy,1.45,'#b04f3a')
    },v,1)
  }
}
function head(d,p,[x,y],angle,i){
  const {tr,path,oval,line,dot}=d,scale=p.headScale||1
  const yaw=p.headYaw??p.yaw??0,side=Math.sin(yaw*Math.PI/180)
  const local=fn=>tr(x,y,angle,fn,scale)
  if(i===8)local(()=>buns(d,side,p.tilt))
  // The ponytail goes behind the skull, with a continuous offset through the frontal pose.
  if(i===6)local(()=>{
    const a=-14-70*side,b=-82+24*side*side
    tr(a,b,-13-74*side+p.tilt*.65,()=>{
      path([[-14,0],[-47,-27,-23,-55,0,-47],[34,-48,37,-23,23,-12],[34,-10,30,4,16,9],[0,17,-10,5,-14,0]],ink,5,copper,true)
      path([[-16,-23],[-15,-32,-9,-37,2,-35]],'#c4653b',7)
      oval(0,1,17,9,'#59e7bc',ink,4)
    })
  })
  const f=p.f
  // Map upper-lid and brow-arch signals onto the existing angled face renderer.
  const features={...f,stableTurn:true,open:(f.open??66)*(1-(f.lid??0)*.003),
    brow:(f.brow||0)+.21*(f.arch||0),look:f.look??0}
  angledHead(d,0,x,y,yaw,angle,features,scale)
  if(i===8)return local(()=>fringe(d,side))
  local(()=>{
    const h=side*34, l=-14+22*side, r=-14-22*side
    if(i===6){
      path([[-86,l],[-99,-59,-43,-102,3,-96],[61,-98,97,-56,86,r],[73,r-15,h+21,-48,h-4,-65],[h-18,-42,-55,l-29,-73,l-17],[-83,l+16,-91,l+11,-86,l]],ink,4.5,copper,true)
      path([[-76,-52],[-48,-100,47,-105,78,-49],[61,-63,18,-73,0,-74],[-28,-76,-55,-65,-76,-52]],ink,3.8,'#54dfbc',true)
      path([[-56,-58],[-43,-65,-25,-67]],'#d78653',5)
      const cx=-38+21*side
      tr(cx,-81+Math.abs(cx)*.28,-20+side*27,()=>{
        for(let q=0;q<5;q++)tr(0,0,72*q,()=>oval(0,-7,5.4,7.1,'#fffcdb',ink,1.8))
        dot(0,0,5.5,'#ffbc39',ink,2)
      })
    }else{
      const c=h+2
      path([[-86,l],[-101,-28,-95,-58,-76,-66],[-82,-85,-54,-99,-34,-91],[-23,-114,7,-114,19,-98],[42,-110,67,-94,66,-79],[90,-77,101,-40,86,r],[73,r-11,c+40,-40,c+30,-57],[c+24,-44,c+3,-42,c-9,-51],[c-7,-56,c-6,-64],[-23,-40,-60,l-29,-68,l-31],[-73,l-6,-77,l+3,-86,l]],ink,4.8,plum,true)
      path([[-74,-57],[-66,-74,-54,-79,-39,-78],[-34,-92,-15,-96,-9,-94]],'#51486b',7)
      tr(38+15*side,-76+side*6,18+side*19,()=>{
        path([[-10,-10],[3,-10],[-1,-1],[10,-1],[-6,15],[-3,4],[-14,4]],ink,2.7,'#ffce50',true)
      })
    }
  })
}
function jacket(d,p,{top:y,w},i){
  const {g,tr,path,box,dot,line}=d,sea=i===6
  tr(p.x,p.y,p.lean,()=>{
    const grad=g.createLinearGradient(-w,0,w*.5,0)
    grad.addColorStop(0,i===8?'#ac193d':sea?'#097076':'#e85f25')
    grad.addColorStop(1,i===8?'#fa4751':sea?'#36c7b7':'#ff963f')
    path([[-w*.61,y-17],[w*.61,y-17],[w*.87,y+14,w*1.19,-25,w*.88,-5],[w*.72,14,-w*.72,14,-w*.88,-5],[-w*1.19,-25,-w*.87,y+14,-w*.61,y-17]],ink,5.3,grad,true)
    g.save();g.clip()
    if(i===8){
      // Ribbed hem, hood drawstrings and a kangaroo pocket.
      box(-w,-7,2*w,20,'#c01c43',2)
      path([[-w*.61,y+3],[0,y+50,w*.61,y+3]],'#891e3a',5)
      for(const s of [-1,1]){
        const x=9*s
        line([x,y+26],[x*1.25,y+50+3*s],'#fff6d0',4)
        dot(x*1.25,y+50+3*s,3,'#ffe4a1',ink,1.5)
      }
      path([[-w*.55,-19],[-w*.37,-45],[w*.37,-45],[w*.55,-19],
        [0,-12,-w*.55,-19]],'#891e3a',3,'#ea3044',true)
      for(const s of [-1,1])line([s*w*.33,-42],[s*w*.48,-23],'#ffd597',3)
    }else if(sea){
      for(const s of [-1,1]){
        line([s*w*.44,y-4],[s*w*.39,y+46],'#205169',11)
        dot(s*w*.39,y+43,5,'#ffce4f',ink,2.6)
      }
      box(-w*.53,y+48,w*1.06,43,'#23516a',8,ink,3)
      line([-w*.31,y+59],[w*.32,y+59],'#70e3c9',3)
    }else{
      line([0,y+22],[0,5],'#ffe597',4.5)
      line([-w*.67,y],[w*.87,-27],'#724127',15)
      line([-w*.67,y],[w*.87,-27],'#fcce69',9)
      box(w*.18,-53,w*.83,44,'#f8c35a',7,ink,3.5)
      path([[w*.19,-46],[w*.6,-33],[w*.98,-46]],ink,3)
      dot(w*.61,-33,3.4,ink)
    }
    g.restore()
  })
}
export function costume(d,p,i){
  if(i<6)return p
  const mark=p.bodyMark
  p.bodyMark=j=>{jacket(d,p,j,i);mark?.(j)}
  p.paintHead=(brush,person,h,r)=>head(brush,person,h,r,i)
  return p
}
// Only replace free hands or a known two-person contact. V3 keeps the far
// arm behind the torso and keeps full control of prop-specific grips.
export const gestures=['dung','di','chay','rut','thang','marathon','vay','chi','noi','nhun','battay','hoa','giup','ketban']
function fingers(d,p,id,other){
  if(!gestures.includes(id))return
  const meeting=['battay','hoa','giup','ketban'].includes(id)
  const draw=[]
  for(const k of [0,1]){
    if(p.farArm===k||!p.arms[k]||!p.palms[k])continue
    const linked=meeting&&k===(other?0:1)
    const kind=linked?(id==='ketban'?'open':'hold'):id==='chi'&&k?'point':
      (id==='vay'&&k||id==='nhun'||id==='noi'&&k)?'open':'hold'
    draw.push({k,kind,linked})
    p.arms[k]=false
  }
  const original=p.bodyMark
  p.bodyMark=j=>{
    original?.(j)
    for(const {k,kind,linked} of draw){
      const end=k?j.B:j.A,elbow=k?j.bE:j.aE,shoulder=k?j.b:j.a
      const angle=Math.atan2(end[1]-elbow[1],end[0]-elbow[0])
      const size=linked?.98:kind==='hold'?.77:.88
      const step=linked?(kind==='open'?0:4):kind==='point'?28*size:15*size
      const tip=[end[0]+step*Math.cos(angle),end[1]+step*Math.sin(angle)]
      const hand=grip(tip,{kind,angle:angle*180/Math.PI,flip:k===0,size,close:linked?1:.78})
      armTo(d,shoulder,hand,{elbow})
      hand.draw(d)
    }
  }
}
export function drawFrame(g,id,i,frame,opts={}){
  const j=opts.partner??(i===0?1:0)
  const a=baseIndex(i,j<6?j:-1),b=baseIndex(j,a)
  const settings={...opts,partner:b}
  if(opts.expression>0&&opts.expression<expressions.length)
    settings.face={...V.config(a,opts.expression),...opts.face}
  // Take the original director's output verbatim, including per-action eye leads.
  const data=gaze.drawFrame(null,id,a,frame,settings)
  data.actor.character=i
  if(data.partner)data.partner.character=j===i&&i<6?data.partner.character:j
  if(!g)return data
  const d=V.pencil(g)
  V.drawFrame(g,id,a,frame,{...settings,directHead(p,t,other){
    const part=other?data.partner:data.actor
    gaze.turnHead(p,(part.face.yaw??0)*(t.flip?-1:1),{look:part.face.look})
    costume(d,p,part.character)
    if(opts.fingers!==false)fingers(d,p,id,other)
  }})
  return data
}
