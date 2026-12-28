// Opt-in view layer for the existing V3 skeleton. All coordinates are local V3 units.
// Positive yaw looks right. Articulated hand coordinates describe the contact, not the wrist.
import { person, solve, drawHead } from '../hanh-dong-v3.mjs';

const PI = Math.PI, R = PI / 180, INK = '#100f17', skin = '#ffc18e';
const unit = x => Math.min(1,Math.max(0,x));
const lerp = (a,b,t) => a + (b-a)*t;
export function easeIn(t,from,to) { const k=unit((t-from)/(to-from));return k*k*(3-2*k); }
export function between(a,b,t) { return a.map((v,i)=>lerp(v,b[i],t)); }
function radial(g,x,y,r,start,end) {
  const fill=g.createRadialGradient(x,y,0,x,y,r);
  fill.addColorStop(0,start);fill.addColorStop(1,end);return fill;
}
function turnXY([x,y],deg) {
  const c=Math.cos(deg*R),s=Math.sin(deg*R);
  return [x*c-y*s,x*s+y*c];
}
function matrixPoint([x,y],origin,angle,scale,sign=1) {
  const v=turnXY([x*scale,y*scale*sign],angle);
  return [origin[0]+v[0],origin[1]+v[1]];
}
function smoothStar(d,x,y,r,deg) {
  d.poly(Array.from({length:10},(_,j)=>{
    let a=(-90+deg+36*j)*R, b=j%2?r*.49:r;
    return [x+b*Math.cos(a),y+b*Math.sin(a)];
  }),'#ffda16','#facb09',1);
}

// Projection of the eye line and temples, including occlusion at the far cheek.
function faceMap(i,yaw) {
  const a=unit(Math.abs(yaw)/90), turn=Math.sin(a*PI/2), k=1-Math.cos(a*PI/2);
  if(i===4){
    // Project the eye line, the moustache and the smile about a shared facial axis.
    const center=52*(.60*turn+.40*a)+6*easeIn(a,.63,1),half=23.6*(1-.12*turn-.60*k);
    return {a,turn,k,center,near:center-half,far:center+half+.4*turn,
      h:-5,occlusion:1-easeIn(a,.56,.79)};
  }
  const space=[21,29,24,23,23,25][i];
  const near=-space+(space+56)*(.62*turn+.38*a);
  const far=space+(84-space)*(.92*turn+.08*a);
  return {a,turn,k,near,far,occlusion:1-easeIn(a,.58,.82),
    h:[-5,6,4,-3,-4,-1][i],center:61*(turn*.75+a*.25)};
}
export function glassesPoint(p,offset=0) {
  const j=solve(p),yaw=p.yaw??0,pose=faceMap(1,yaw);
  const point=[(pose.near-19+3*pose.turn)*(yaw<0?-1:1),pose.h+20+offset];
  return matrixPoint(point,j.H,roll(p),p.headScale||1);
}
function roll(p) {return p.tilt+p.lean*(p.follow??.58);}
// Chú Tư's moustache, eye line and smile turn about the same axis.
// Leave room between the distant brow and sideburn even when the brows lift.
function chuTuFace(d,v,f){
  const {g,tr,path,oval,line}=d;
  const {a,turn:q,k,near,far,h,center,occlusion}=v;
  const look=(f.look??22)*.047,down=(f.down??0)*.046;
  const arch=unit((f.arch??86)/100);
  const smile=(f.smile??28)*.01,gap=unit((f.mouth??0)*.01);
  for(const side of [1,-1]){
    const away=side>0;
    if(away && occlusion<=.20)continue;
    const height=unit((f.open??66)*.01*(away ? 1-(f.wink||0)*.01 : 1));
    const lift=(f.brow||0)*.064+side*(f.quirk||0)*.05;
    const by=-25-Math.min(8,lift);
    const slope=(f.tilt||0)*.048;
    const offset=side*3*(1-k)-(away ? q*(3+.66*Math.max(0,lift)) : 0);
    const width=away ? (1-.24*q)*(.28+.72*occlusion) : 1-.16*k;
    tr(away?far:near,h-side*.8*q,0,()=>{
      if(away)g.globalAlpha*=easeIn(occlusion,.20,.38);
      path([[offset-11,by-side*slope],[offset,by-7+Math.abs(slope)*.65,offset+11,by+side*slope]],INK,6.5);
      if(height>.035)oval(look,down,5.9,Math.max(.55,12*height),INK);
      if(height<.87){
        const closed=1-easeIn(height,0,.42),y=down+10*height+3*closed;
        const curve=closed*(8+8*arch);
        tr(look*.4*(1-closed),y,0,()=>{
          const w=10+1.4*closed;
          path([[-w,0],[0,-curve,w,0]],INK,2.9+closed);
        });
      }
    },width,away ? .66+.34*occlusion : 1);
  }
  const farCurl=1-easeIn(a,.54,.82),width=(1-.25*q)*farCurl;
  const curl=()=>path([[.7,-2],[1,-10,8,-12,15,-8],
    [24,-3,33,2,42,-7],[43,-8,43,-6,42,-3],
    [39,10,24,15,10,10],[4,8,.7,4,.7,-2]],null,0,INK,true);
  tr(center,24-1.5*k-1.5*gap,0,()=>{
    tr(0,0,0,curl,-(1-.16*q),1);
    const overlap=easeIn(a,.54,.755);
    if(farCurl>.09)tr(-14*overlap,0,0,curl,width,(1-.09*q)*(1-.50*overlap));
  });
  const x=center-9*(1-width)-2.5*k*gap;
  const w=17.8*(1-.27*q-.17*k)*(1-(f.round||0)*.004);
  tr(x,49-3*k,-1.4*q-(f.skew||0)*.03,()=>{
    const corner=-smile*4,top=12*smile*(1-gap)-11*gap;
    if(gap<.04){
      path([[-w,corner],[0,top,w,corner]],INK,3.45);
      return;
    }
    const depth=19.5*gap*(1-.16*k);
    const bottom=corner+(top-corner)*2/3+depth*4/3;
    path([[-w,corner],[0,top,w,corner],
      [w*.95,bottom,-w*.95,bottom,-w,corner]],INK,3.2,INK,true);
    g.save();g.clip();
    const lip=(top+corner)*.5;
    if(gap>.22)oval(0,lip+depth*.94,w*.65,depth*.32,'#ff8a83');
    if(f.teeth>0){
      const t=lip+depth*.7*unit(f.teeth/100);
      path([[-w,-25],[w,-25],[w,t-1.5],[0,t+1.5,-w,t-1.5]],null,0,'#fffaf1',true);
      for(const pos of [-.43,.14,.6])line([w*pos,-15],[w*pos,t-.7],INK,1.2);
    }
    g.restore();
  });
  if(f.blush){
    g.save();g.globalAlpha*=unit(f.blush);oval(near-14,h+20,11,4.2,'#ec836b');g.restore();
  }
}

function features(d,i,v,f) {
  if(i===4)return chuTuFace(d,v,f);
  const {g,oval,dot,path,line,tr}=d;
  const {turn:q,k,near,far,h,center:x,occlusion}=v;
  const eyeOpen=unit((f.open??66)/100), bLift=(f.brow??0)*.064;
  const look=(f.look??22)*.047,down=(f.down??0)*.046;
  const eye=(cx,visible,side)=>{
    if(visible<.035)return;
    const height=eyeOpen*(side>0?1-(f.wink||0)*.01:1);
    tr(cx,h-(side>0?1.8:0),0,()=>{
      const thick=i===3?6.5:3.4;
      const off=(side>0?-1:1)*(f.quirk??(i===1?36:0))*.05;
      const by=(i===1?(f.stableTurn?-40:-36):i===5?-19:-25)-bLift+off;
      const slope=(i===3?-4:0)+(f.tilt||0)*.05;
      path([[-10,by-side*slope],[0,by-6+Math.abs(slope)*.65,10,by+side*slope]],INK,thick);
      if(height>.055) {
        oval(look,down,5.9,Math.max(.55,12*height),INK);
        if(height<.84 || i===5) path([[-10+look*.4,down+10*height],[look,down+10.8*height,11+look*.4,down+9.4*height]],INK,2.9);
      } else path([[-10,down+2],[0,down-7,10,down+2]],INK,3.7);
      if(i===2||i===5)path([[-6,down+1],[-12,down+1,-13,down-4]],INK,2.5);
    },visible,1);
  };
  const nv=1-.16*k, fv=(1-.37*q)*occlusion;
  if(i===1) {
    const bias=f.glassesY||0, gy=h+bias;
    const rx=27*(1-.21*k), start=near-rx;
    path([[-75+8*q,gy-2-4*q],[-59,gy-4-3*q,start,gy-2]],INK,4.3);
    if (f.stableTurn && q<.32) {
      g.save();g.globalAlpha*=1-easeIn(q,0,.32);
      path([[75,gy-2],[66,gy-4,far+26,gy-2]],INK,4.3);g.restore();
    }
    if(fv>.03){
      const rw=Math.min(27*fv,Math.max(1,far-near-rx-3));
      path([[near+rx-1,gy-1],[(near+far)*.5,gy-7,far-rw+2,gy-2]],INK,4);
      oval(far,gy-2,rw,28,'#fff7d42a',INK,3.8*occlusion);
    }
    oval(near,gy,rx,28,'#fff7d42a',INK,3.9);
    path([[near-rx*.76,gy-8],[near-rx*.67,gy-14,near-rx*.36,gy-19]],'#fff9dd',2.4);
    dot(start,gy-2,2.4,INK);
  }
  eye(far,fv,1);eye(near,nv,-1);
  const smile=(f.smile??28)*.01, gap=(f.mouth??0)*.01;
  const my=[40,47,40,39,47,35][i]-5*k;
  const w=20*(1-.44*q)*(1-(f.round||0)*.004);
  const mouthX=x*(1-.034*k)-(f.stableTurn&&i===1?7*k:0);
  tr(mouthX,my,(-4-(f.skew||0)*.03)*(f.stableTurn?q:1),()=>{
    if(gap<.04) {
      path([[-w,-smile*5],[0,smile*12,w,-smile*6]],INK,3.9);
    } else {
      path([[-w,-smile*5],[0,smile*7-15*gap,w,-smile*5],[w*.92,24*gap+13*smile,-w*.78,24*gap+12*smile,-w,-smile*5]],INK,3.2,INK,true);
      g.save();g.clip();
      oval(2,18*gap+7*smile,w*.7,7*gap,'#ff8a83');
      if(f.teeth>0 || (i===0&&smile>.3)) {
        path([[-w+1,-smile*5+1.5],[0,smile*7+7*gap,w-1,-smile*5+1.5]],'#fffaf1',5);
        for (const f of [-.5,.09,.55])line([w*f,-7],[w*f-1,10],INK,1.6);
      }
      g.restore();
    }
  });
  if(f.blush) {g.save();g.globalAlpha*=unit(f.blush);oval(near-14,h+20,11,4.2,'#ec836b');g.restore()}
}

// Each point is an inset from the skull at a given height. The receding
// sideburn follows the curved silhouette instead of flattening to a spike.
function chuTuHair(d,v,rx,ry,color){
  const shape=[
    [0,0],[-3,-4,-4,-12,-2,-15],[-6,-23,-4,-33,-.5,-37],
    [-6,-45,-4,-55,2,-55],[8,-63,21,-62,23,-51],
    [25,-46,21,-40,19,-38],[26,-30,22,-21,15,-21],
    [17,-12,10,-5,6,-5],[3,-5,3,-2,0,0]
  ];
  for(const side of [-1,1]){
    const far=side>0, show=far?1-easeIn(v.a,.12,.74):1;
    if(show<.015)continue;
    const pts=shape.map(row=>{
      const out=[];
      for(let i=0;i<row.length;i+=2){
        const inset=row[i],h=row[i+1];
        const y=far?-29+(h+29)*(.56+.44*show):h;
        const edge=rx*Math.sqrt(1-y*y/(ry*ry));
        const px=far?inset*show-(1-show):inset+Math.max(0,inset-1)*(.98+.006*h)*v.turn;
        out.push(side*(edge-px),y);
      }
      return out;
    });
    d.g.save();
    d.g.globalAlpha*=easeIn(show,0,.18);
    d.path(pts,INK,4.55*(.69+.31*show),color,true);
    d.g.restore();
  }
}

// Profiles are reconstructed from shapes. The contours, hair and glasses turn separately.
export function angledHead(d,i,x,y,yaw=65,tilt=0,f={},scale=1) {
  const {g,tr,oval,path,box,line}=d;
  const v=faceMap(i,yaw),q=v.turn,k=v.k;
  const charcoal='#555357',black='#0b0a10';
  const stable=f.stableTurn, sign=stable && yaw<0 ? -1 : 1;
  if(stable && i!==4)v.occlusion=1-easeIn(v.a,.51,.705);
  tr(x,y,tilt,()=>{
    const r=i===5?83:i===3?89:87, ry=i===5?82:86;
    g.lineCap='round';g.lineJoin='round';
    if(i===5){
      const bx=-55*q;
      oval(bx,-91+q*15,36,34,charcoal,INK,5.5);
      oval(bx+4*q,-72+q*16,30,12,'#f27469',INK,4);
    }
    if(i===2&&stable){
      const edge=105-94*q;
      path([[0,-88],[-95,-99,-123,35,-99,70],[-92,63,-95,73,-87,76],[edge-12,76],[edge+12,64,edge,-78,0,-88]],black,4,black,true);
    }else if(i===2){
      const edge=96-98*q;
      path([[-2,-88],[-94,-99,-132,24,-96,67],[-95,59,-94,55],[-80,88,-39,79,-24,77],[edge,74],[edge+6,53,edge+9,71],[edge+21,37,edge+8,-67,-2,-88]],black,5,black,true);
    }
    if(i===3) {
      const brim=()=>path([[-63,-22],[-106,-7,-144-9*q,11,-119-8*q,23],[-109-7*q,30,-72,24,-55,18]],INK,5,'#ef3223',true);
      if(stable)tr(0,0,0,brim,.51+.49*q,1);
      else brim();
    }
    g.save();
    if((i===4||stable)&&yaw<0)g.scale(-1,1);
    oval(0,0,r,ry,radial(g,27,-28,129,'#ffd1a2',skin),INK,5.6);
    g.clip();
    path([[-58,-85],[-106,22,-45,97,63,58],[9,126,-114,90,-112,-15],[-98,-91]],null,0,'#9d521d44',true);
    g.restore();
    if(i===1)tr(0,0,0,()=>{
      for (let j=0;j<3;j++) {
        const a=-6+14*j+q*3*sign;
        path([[a,-84],[a+3,-104+j*3,a+13,-108+j*4,a+23,-105+j*4]],INK,4.1);
      }
    },sign,1);
    if(i===2 && stable) {
      // The clip belongs to the same side of Na's hair as she passes through 0°.
      tr(0,0,0,()=>{
        const side=sign*q,part=-12+37*side,l=-85+7*Math.max(0,-side),r=85-7*Math.max(0,side);
        const ly=-18+17*side,ry=-18-17*side;
        path([[l,ly],[-76,-114,74,-114,r,ry],[r-12,ry-13,part+22,-34,part,-60],[part-13,-34,l+13,ly-20,l,ly]],black,5,black,true);
        smoothStar(d,49-34*q*q+9*side,-56-5*q,13,-8);
      },sign,1);
    } else if(i===2) {
      const hx=-36+77*q;
      path([[-86,22],[-91,-35,-61,-90,2,-91],[52,-90,82,-55,86,-14],[75,-34,64,-35,hx+21,-46],[hx+28,-39,hx+31,-37],[hx+15,-37,hx,-43,hx-3,-59],[hx-17,-39,hx-49,-51,hx-51,3],[hx-53,27,hx-52,58,hx-78,72],[-108,69,-109,35,-86,22]],black,3,black,true);
      smoothStar(d,60-88*q,-42+7*q,14,-8);
    }
    if(i===3){
      const cx=stable?52*q:9+47*q;
      path([[-88,-3],[-95,-117,71,-146,86,-23],[63,-69,-40,-82,-88,-3]],INK,5,'#fa3122',true);
      path([[cx-21,-62+7*q],[cx-21,-84+5*q,cx+18,-79+3*q,cx+20,-54+6*q]],INK,4);
      tr(cx,0,0,()=>path([[-14,-61+6*q],[-14,-51+5*q,-23,-39+4*q],[-9,-45,-2,-53],[-4,-36],[9,-46,12,-58+5*q]],INK,3,black,true),sign,1);
    }
    if(i===4)chuTuHair(d,v,r,ry,charcoal);
    if(i===5){
      const part=stable?52*q:-16+68*q;
      path([[-82,-2],[-81,-114,73,-113,82,-6-17*q],[74,-24-12*q,part+8,-35,part,-63],[part-19,-22,-66,-28,-82,-2]],INK,4.5,charcoal,true);
    }
    features(d,i,v,{...f,look:(f.look??(yaw<0?-32:32))*(yaw<0?-1:1)});
  },yaw<0?-scale:scale,scale);
}

// Call after swingArms to keep the gait's upper/lower arm lengths.
export function faceSide(p,yaw,options={}) {
  const amount=unit(Math.abs(yaw)/90),side=yaw<0?-1:1;
  p.yaw=yaw;p.profile=amount;p.span=1-.13*amount;
  p.farArm=side>0?1:0;p.dir=side;
  if(options.feet!==false&&!p.stride){
    p.L=[-34+12*amount,-7];p.R=[34-12*amount,-7];
    p.knee=[side,side];p.soles=[-2,1];
  }
  return p;
}
export function drawSide(d,p,j=solve(p),options={}) {
  const arms=p.arms.slice();
  for(const a of options.hideArms||[])arms[a]=false;
  const shown={...p,arms,behind:[true,true]};
  person(d,shown,j,false,true);
  if(p.paintHead)p.paintHead(d,p,j.H,roll(p));
  else if(p.yaw==null)drawHead(d.g,p.i,...j.H,roll(p)*R,p.f,p.headScale||1);
  else angledHead(d,p.i,...j.H,p.yaw,roll(p),p.f,p.headScale||1);
  return j;
}

// A contact stays in prop space through the entire grab. Rotate the prop and hand about
// the same point. Draw the palm first, then the prop, then wrap the thumb over it.
export function grip(contact,{kind='hold',angle=0,size=1,flip=false,close=1}={}) {
  const cl=unit(close),fl=flip?-1:1;
  const tip=kind==='point'?33:kind==='press'?25:kind==='pinch'?23:kind==='cap'?18:17;
  const at=(x,y)=>matrixPoint([x-tip,y],contact,angle,size,fl);
  const wrist=at(-6,0);
  function paint(d,layer){
    const {g,oval,path,line,tr}=d;
    const color='#141320',shade='#4b4754',halo='#696373',far='#242332';
    function digit(points,width,col=color,gleam=false){
      path(points,col,width);
      if(gleam) {
        const thin=points.map(p=>p.map((a,i)=>i%2?a-width*.26:a));
        path(thin,shade,.85);
      }
    }
    tr(...contact,angle,()=>{
      g.translate(-tip,0);g.lineCap=g.lineJoin='round';
      if(layer==='back'){
        oval(2,0,11.5,9.5,color);
        if(kind==='pinch'||kind==='hold'){
          digit([[3,2],[9,9+4*(1-cl),tip,2+7*(1-cl)]],6.6,far);
          digit([[3,4],[6,11,12,9]],6.5,far);
        }
        if(kind==='cap')digit([[2,0],[9,-8,tip+5,-10]],7.5,far);
      }else{
        if(kind==='hold'){
          oval(0,1,8,10,color);
          for(let i=0;i<3;i++){
            const y=-4+i*6;
            digit([[1,y],[7,y-1,14-i*2+(1-cl)*5,y+(1-cl)*(i-1)*4]],6.4,color,true);
          }
          digit([[0,-1],[4,-12,10,-10],[15,-8,tip,-4-(1-cl)*8]],7.5,color,true);
        }else if(kind==='cap'){
          oval(2,-3,9,8,color);
          for(let i=0;i<3;i++){
            const a=tip+(i-1)*6.1;
            digit([[1,-3],[a-1,-7,a,-2],[a+1,2,a+(1-cl)*6,5-2*Math.abs(i-1)-6*(1-cl)]],6.8,color);
            if(i>0)path([[a-3.1,-2],[a-2.9,1,a-3,3-5*(1-cl)]],shade,1.1);
          }
          digit([[0,-1],[2,-7,7,-5],[10,0,8,4-7*(1-cl)]],7.4,color,true);
        }else if(kind==='pinch'){
          oval(2,0,9,9,color);
          digit([[1,0],[6,-9-6*(1-cl),13,-7-7*(1-cl)],[18,-5-7*(1-cl),tip-2,-2-8*(1-cl)]],6.8,color,true);
          digit([[0,5],[3,9,9,8]],6.3,color);
          digit([[3,5],[9,7,13,4]],5.4,color,true);
        }else if(kind==='point'){
          oval(3,3,11,9,color);
          digit([[3,-2],[17,-1,tip-3,0]],6.8,color,true);
          for(let k=0;k<2;k++)digit([[4,5+k*5],[10,6+k*5,15-3*k,5+5*k]],5.9,color,true);
          digit([[0,1],[6,-4,12,5]],5.7,color,true);
        }else if(kind==='press'||kind==='open'){
          const spread=(kind==='open'?1:1-cl);
          oval(3,0,11,9,color);
          for(let i=0;i<3;i++){
            const a=(i-1)*5.9,b=a*(1+.7*spread);
            digit([[4,a],[12,a-1,tip-3-2*Math.abs(i-1),b]],6.3,color,true);
          }
          digit([[1,1],[4,9,13,9+spread*6]],6.7,color,true);
        }else throw new Error('Kiểu bàn tay chưa được hỗ trợ: '+kind);
        path([[-5,-4],[-2,-7,1,-6]],halo,1);
      }
    },size,fl*size);
  }
  return {contact,wrist,at,back:d=>paint(d,'back'),front:d=>paint(d,'front'),
    draw(d){paint(d,'back');paint(d,'front')}};
}

// Two-bone inverse kinematics with bend away from the face. A custom elbow is
// available for side views, where the upper arm is foreshortened.
export function armTo(d,shoulder,hand,{bend=1,elbow,len=59,width=6.3,far=false}={}){
  const wrist=hand.wrist, dx=wrist[0]-shoulder[0], dy=wrist[1]-shoulder[1];
  const q=Math.hypot(dx,dy)||.01,mid=between(shoulder,wrist,.5);
  const h=Math.min(.84*len,Math.sqrt(Math.max(0,len*len-q*q/4)));
  const joint=elbow??[mid[0]-bend*dy*h/q,mid[1]+bend*dx*h/q];
  d.path([shoulder,between(shoulder,joint,.78),[...joint,...between(joint,wrist,.22)],wrist],far?'#292536':INK,width);
  return joint;
}

// fit the entire wrist/contact/result envelope; the renderer re-draws vectors at full resolution
export function frameHands(points,{width=1080,height=1920,margin=18,safeWidth=.83,safeHeight=.51}={}){
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  return {x:(x0+x1)/2,y:(y0+y1)/2,scale:Math.min(width*safeWidth/(x1-x0+2*margin),height*safeHeight/(y1-y0+2*margin))};
}
export function camera(d,wide,tight,k,draw,aim=[540,888]){
  const z=unit(k),s=wide.scale*(tight.scale/wide.scale)**z;
  const x=lerp(wide.x,tight.x,z),y=lerp(wide.y,tight.y,z);
  d.tr(aim[0]-s*x,aim[1]-s*y,0,()=>draw({x,y,s}),s);
}
