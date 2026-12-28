// A non-destructive director for the V3 action catalogue. Angles are ° in actor
// space. A mirrored shot mirrors the whole performance, including the gaze.
import * as V3 from '../hanh-dong-v3.mjs';
import {angledHead} from './goc-nghieng-tay.mjs';
export * from '../hanh-dong-v3.mjs';

const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x));
const turnLimit=x=>clamp(x,-90,90);
const stride={di:64,chay:71,rut:78,thang:68,marathon:70,dulich:55,vac:56};
const side={bo:61,truon:63,hitdat:43,boi:55,tiepsuc:58,xedap:66,xemay:65,duongdai:68,
  cheo:49,van:56,patin:58,bang:56,boxing:49,vo:51,lao:61,phim:56};
const paired={om:58,hon:64,battay:49,damphan:41,cai:52,hoa:46,keoco:59,ketban:46};
function byAction(p,id,phase,pair,other) {
  const r=phase*2*Math.PI;
  if(id==='xoay')return 82*Math.sin(r);
  if(id==='lac')return p.turn*48;
  if(id==='tau')return 46*Math.cos(r);
  if(id==='leo')return 23*Math.sin(r+.25);
  if(id==='liec')return 24*p.turn;
  if(id==='kinh')return 16*p.turn;
  if(id==='tiepsuc'&&other)return -57;
  if(pair)return (other?-1:1)*((paired[id]??42)+3*Math.sin(r+(other ? .72 : 0)));
  if(stride[id]!=null){
    const rate=['di','vac','dulich'].includes(id)?1:2;
    return stride[id]+(id==='dulich'?13:3.25)*Math.sin(rate*r-.38);
  }
  if(side[id]!=null)return side[id]+(id==='boi'?14:3)*Math.sin(r);
  return (p.turn || p.f.turn || 0)*72;
}
function keys(track,frame){
  if(!track.length)throw RangeError('Thiếu mốc quay mặt');
  let prev=null;
  for(const k of track){
    if(!Array.isArray(k)||k.length!==2||!k.every(Number.isFinite)||(prev&&k[0]<=prev[0]))
      throw RangeError('Mốc quay mặt phải là [khung, góc] tăng dần theo thời gian');
    if(frame<=k[0])return prev?prev[1]+(k[1]-prev[1])*smooth((frame-prev[0])/(k[0]-prev[0])):k[1];
    prev=k;
  }
  return prev[1];
}
function paint(d,p,H,roll){
  angledHead(d,p.i,...H,p.headYaw,roll,{...p.f,stableTurn:true},p.headScale||1);
}

// Called after the action has established the skeleton. Never modify the
// shoulders, depth of the arms, feet, or grip when only the head turns.
export function turnHead(p,yaw,{look}={}){
  if(!Number.isFinite(yaw))throw TypeError('Góc quay phải là số hữu hạn');
  p.headYaw=turnLimit(yaw);
  p.yaw=p.headYaw;
  p.paintHead=paint;
  if(look!=null)p.f.look=clamp(look,-100,100);
  return p;
}
export function followTrack(p,track,frame,{lead=2,look}={}){
  const yaw=keys(track,frame),next=keys(track,frame+lead);
  return turnHead(p,yaw,{look:look??(.64*yaw+3.2*(next-yaw))});
}
function director(opts,time){
  const {gaze='auto',partnerGaze='auto',gazeFrame=time}=opts;
  return (p,{id,frame,frames,pair},other)=>{
    const mode=other && gaze!=='legacy'?partnerGaze:gaze;
    if(mode==='legacy')return;
    const explicit=other?undefined:opts.face?.look;
    if(Array.isArray(mode))return followTrack(p,mode,gazeFrame,{look:explicit});
    if(Number.isFinite(mode))return turnHead(p,mode,{look:explicit??.62*mode});
    if(!['auto','front','glance'].includes(mode))throw RangeError('Kiểu quay mặt không hợp lệ');
    const auto=byAction(p,id,frame/frames,pair,other);
    if(mode==='front')return turnHead(p,0,{look:explicit??0});
    if(mode==='glance'){
      const home=stride[id]??side[id]??(pair?(other?-46:46):0);
      const target=Math.abs(home)>24?0:66;
      return followTrack(p,[[0,home],[.16*frames,home],[.4*frames,target],[.55*frames,target],[.83*frames,home],[frames,home]],frame,{look:explicit});
    }
    // Leave front-only actions (sleep, eating, reading...) on their original
    // portrait, including contact with the mouth. Always keep the same artist
    // through zero for rotation or a head shake.
    if(!other&&auto===0&&!['xoay','lac','tau','leo','nghi','liec','kinh','chi'].includes(id))return;
    const forward=byAction(p,id,(frame+2)/frames,pair,other);
    turnHead(p,auto,{look:explicit??((p.f.look??.55*auto)+2.1*(forward-auto))});
  };
}
export function drawFrame(g,id,i,frame,opts={}){
  return V3.drawFrame(g,id,i,frame,{...opts,directHead:director(opts,frame)});
}
export function render(canvas,choice,f,options={}){
  return V3.render(canvas,choice,f,{...options,directHead:director({...choice,...options},f)});
}
export function packet(entry){
  return {...V3.packet(entry),gaze:entry.gaze??'auto',partnerGaze:entry.partnerGaze??'auto'};
}
export function motionData(entries){
  return {version:2,fps:30,width:800,height:580,origin:'top-left',yaw:'degrees on screen, positive right',
    clips:entries.map(entry=>{
      const a=packet(entry),act=V3.byId[a.id];
      return {...a,name:act.name,beat:act.beat,frames:Array.from({length:act.frames},(_,f)=>
        drawFrame(null,a.id,a.i,f,{...a,partner:a.j}))};
    })};
}
