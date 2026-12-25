// Five short inserts, drawn in V3 character units. t is the time in the source episode.
import {body,solve} from '../hanh-dong-v3.mjs';
import {armTo,between,camera,drawSide,easeIn as e,faceSide,glassesPoint,grip} from '../lib_ep_v3/goc-nghieng-tay.mjs';

const ink='#241b25',brown='#65392c',paper='#fff6d8',pi=Math.PI,S=Math.sin,C=Math.cos;
const mix=(a,b,u)=>a+(b-a)*u, blink=(t,b)=>1-e(t,b-.085,b)*e(-t,-b-.11,-b);
function actor(i,t,yaw,lean,tilt,f){
  const p=faceSide(body(i,t*.25),yaw);
  Object.assign(p,{lean,tilt,breathe:1.15*S(t*3),f:{smile:34,open:65,look:Math.sign(yaw)*50,...f}});
  return p;
}
function grad(d,y,h,a,b){
  const fill=d.g.createLinearGradient(0,y,0,y+h);fill.addColorStop(0,a);fill.addColorStop(1,b);return fill;
}
function label(d,x,y,text,size,color=ink){
  const g=d.g;g.save();g.fillStyle=color;g.font=size+'px Viet';g.textAlign='center';g.textBaseline='middle';g.fillText(text,x,y);g.restore();
}
function glints(d,x,y,k){
  if(k<=0||k>=1)return;
  for(let n=0;n<4;n++){
    let a=(-142+33*n)*pi/180,r=12+18*k;
    d.line([x+C(a)*r,y+S(a)*r],[x+C(a)*(r+9*S(pi*k)),y+S(a)*(r+9*S(pi*k))],'#ffe583',2.8);
  }
}
function wood(d,y,pale=false){
  d.box(-640,y,1280,450,grad(d,y,200,pale?'#edb97b':'#cb8757',pale?'#ce834c':'#954333'),0);
  d.line([-630,y],[630,y],'#9a5539',2);
  for(let i=0;i<10;i++){
    const h=y+10+i*14;
    for(let j=-6;j<6;j++){
      const x=j*110+12*S(i+2*j);
      d.path([[x,h],[x+22,h-3,x+41,h+3,x+63+18*S(i),h]],'#803e2a25',.95);
    }
  }
  d.box(-630,y+48,1260,7,'#ffe6b467',1);
  d.box(-630,y+57,1260,6,'#71392255',1);
}
function setKitchen(d,t,warm=false) {
  d.box(-850,-800,1700,1500,grad(d,-410,350,warm?'#ffe0a4':'#fff0bc',warm?'#eaba86':'#d9ead0'),0);
  for(let j=-6;j<8;j++)d.line([j*48,-640],[j*48,0],'#fffcdb9c',1.9);
  for(let j=-13;j<1;j++)d.line([-390,j*48],[480,j*48],'#fffcdb9c',1.9);
  d.box(112,-484,236,220,'#faffea',6,'#a6b594',3);
  d.box(121,-475,219,201,grad(d,-476,199,'#80cfec','#fff9cb'),3);
  for(let j=0;j<9;j++)d.oval(139+22*j,-290+4*S(j),18,10+14*C(j)**2,j%2?'#93c47a':'#bed790');
  d.box(165,-480,8,210,'#fffbe5',0);
  d.box(120,-365,225,7,'#fffbe5',0);
  d.box(102,-269,249,10,'#f8edcf',3,'#caaa79',1.6);
  d.box(-245,-305,146,8,'#b07048',3,'#714632',2);
  for(let j=0;j<3;j++){
    const x=-232+38*j;d.box(x,-340,27,35,'#fffae6',4,'#a06e50',1.6);d.box(x-1,-343,29,7,['#a35647','#61a388','#dda338'][j],2);
  }
  d.poly([[202,-480],[261,-480],[13,-82],[-99,-82]],'#fffbd735');
  d.box(-610,-155,1220,10,'#bb8863',2);
  d.box(-610,-145,1220,360,'#d0a571',0);
  d.tr(198,-151,0,()=>{
    for(let i=0;i<5;i++)d.oval((i-2)*8,-36+S(i)*4,6,19,'#679861',null,0,(i-2)*.43);
    d.poly([[-16,-24],[16,-24],[12,0],[-12,0]],'#df8156','#96482d',1.4);
  });
}
function bg(d,z,draw) {d.tr(540-120*z,930+220*z,0,draw,3.5+.64*z)}
function food(d,x,y){
  d.tr(x,y,0,()=>{
    d.oval(0,0,55,12,'#6a311f47');
    d.oval(0,-5,53,12,'#bfdae1','#486776',2);
    d.oval(0,-8,53,11,'#fff8de','#486776',1.6);
    for(let i=0;i<2;i++)d.tr(i*8-4,-14-5*i,-8+9*i,()=>{
      d.box(-32,-7,60,12,'#b66225',4,brown,1.8);
      d.box(-32,-10,60,11,'#ffda83',4,'#b07a3c',1.4);
      for(let j=0;j<6;j++)d.oval(-26+9*j,-5+S(j)*1.5,1.6,.9,'#d58943');
    });
  })
}
function berry(d,x,y,s=1){
  d.tr(x,y,0,()=>{
    d.path([[0,10],[-15,2,-10,-9,0,-6],[10,-10,14,2,0,10]],'#aa2537',1,'#ed4350',true);
    d.poly([[0,-4],[-7,-8],[-1,-7],[0,-11],[2,-7],[7,-9]],'#347748','#347748',.8);
    for(const [a,b] of [[-4,-2],[4,-2],[0,3]])d.oval(a,b,.85,1.4,'#ffdb87');
  },s);
}
function glassJar(d,x,y,s=1) {
  d.tr(x,y,0,()=>{
    d.box(-21,-35,42,16,'#d1edec',4,'#493238',2.4);
    d.box(-28,-27,56,61,'#e1eeec',10,ink,2.6);
    d.box(-24,-20,48,49,grad(d,-20,47,'#f45558','#ad1738'),7,'#8b263c',1);
    d.oval(0,-18,23,3,'#ec434f');
    d.box(-20,-11,40,30,'#fff5d9',8,'#b32e46',1);
    berry(d,0,4,1.04);
    d.box(-26,-34,51,4,'#fffdeb',2,'#58404a',1.2);
    d.oval(0,-35,21,3,'#932f35','#4d3936',1.2);
    d.line([-23,-14],[-23,5],'#fff9d994',2.4);
    d.line([18,-23],[21,-21],'#ffffffbb',1.8);
  },s);
}
function lid(d,x,y,angle,u,s=1){
  d.tr(x,y,angle,()=>{
    d.box(-26,-7,52,15,grad(d,-7,15,'#ffec82','#e09a13'),3,'#612f1d',2.1);
    for(let n=0;n<32;n++){
      const a=(n/32*2*pi+u*1.18)%(pi*2);
      if(C(a)<=0)continue;
      d.line([24*S(a),-4],[24*S(a),5],'#b76019',1.3*C(a)+.2);
    }
    d.oval(0,-6,25,3.8,'#ffd358','#80481e',1.4);
    d.oval(0,-6,18,2.1,'#ecab26');
    d.dot(23*S(-.3+u*1.18),1,3.4,'#c2422e','#fff3a8',.8);
  },s);
}
function jarScene(d,t){
  const warm=t<16.43;
  if(t>=19.67){
    const b=e(t,19.68,20.22);bg(d,0,()=>setKitchen(d,t));
    for(const [id,side] of [[0,1],[3,-1]]) {
      const p=actor(id,t,side*(63-18*b),4*side,-side*6,{open:38+59*b,brow:66*b,mouth:56*b,round:100,smile:4,look:side*68,down:32});
      d.tr(540-292*side,1612+side*21+11*b,0,()=>drawSide(d,p),2.72);
    }
    d.tr(540,1208,0,()=>wood(d,0),3.7);
    d.oval(540,1364,151,20,'#692b2459');
    d.tr(540,1247,0,()=>glassJar(d,0,0),3.52);
    return;
  }
  const z=warm?e(t,11.85,13.37):1-.42*e(t,18.54,19.58);
  bg(d,z,()=>setKitchen(d,t));
  const p=actor(5,t,42+44*e(t,10.78,12.28),6+4*e(t,11,13),9,{open:58*blink(t,11.44),smile:65,down:85});
  const entry=e(t,10.8,11.81);
  p.x=-25*(1-entry);p.y+=2*S(entry*4*pi);
  const j=solve(p);
  const dip=e(t,13.29,14.55),up=e(t,15.93,16.43);
  const x=warm?96+12*dip+p.x:105,y=warm?-190+36*dip-48*up+1.9*S(4*pi*entry):-141;
  const grasp=e(t,11.6,12.18);
  const twist=e(t,16.63,17.75),pop=e(t,17.75,18.26);
  const h=[x-7*pop,y-36-3*twist-39*pop-3*S(pop*pi)];
  const touch=warm?between([35,-144],[x-18,y-6],grasp):[h[0]-14+20*twist,h[1]-3];
  const left=grip(touch,{kind:warm?'hold':'cap',angle:warm?-11:9*twist-12*pop,size:1.05,close:warm?grasp:1});
  const right=warm?grip([x+21,y+8],{kind:'hold',angle:126,flip:true,size:.88}):grip([x-20,y+10],{kind:'hold',angle:18,size:1.0});
  const wide={x:44,y:-237,scale:3.64};
  const close={x:warm?100:98,y:warm?-153-16*up:-161-9*pop,scale:warm?7.0:9.35};
  camera(d,wide,close,z,()=>{
    armTo(d,j.b,right,{elbow:warm?[72,-207+31*dip-40*up]:[44,-179],far:true});
    drawSide(d,p,j,{hideArms:[0,1]});
    wood(d,-128,true);
    food(d,-66,-85);
    d.oval(103,-105,52,7,'#66332542');
    if(warm){
      d.oval(110,-116,42,8,'#87d2eb','#334e5f',2.1);
      for(let j=0;j<3;j++){
        const f=(t*.56+j/3)%1;
        d.g.save();d.g.globalAlpha=.72*S(pi*f);
        const a=111+(j===1?-1:1)*(30+6*j);
        d.path([[a,-118-48*f],[a+7,-129-48*f,a-5,-131-48*f,a,-144-48*f]],'#fffef4',1.9);d.g.restore();
      }
    }
    right.back(d);
    armTo(d,j.a,left,{elbow:[1+24*grasp,-157+15*dip-24*up-30*pop]});
    left.back(d);
    glassJar(d,x,y,warm?-1:1);
    right.front(d);
    if(warm)lid(d,x,y+36,180,0);
    else lid(d,...h,-12*pop,twist);
    left.front(d);
    if(warm) {
      d.oval(110,-116,39,7,'rgba(82,183,222,.32)');
      d.path([[68,-116],[76,-85,88,-85,110,-85],[133,-85,143,-86,152,-116],[123,-106,90,-108,68,-116]],'#2b4a69',2,'#fff7e4',true);
      d.path([[71,-108],[93,-100,127,-99,149,-108]],'#458db7',3);
      if(dip>0&&up<1)d.path([[77,-116],[86,-112,94,-116,104,-114],[120,-112,125,-115,143,-116]],'#edfffc',1.4);
    }else glints(d,h[0]+19,h[1]-10,e(t,17.74,18.37));
  },[540,warm?888:817]);
}

// Tea-room insert. The turning page is a hinged sheet with a lifted outer corner.
function maple(d,x,y,r){
  d.tr(x,y,16,()=>{
    d.poly([[-.8,.2],[-1,-.3],[-.53,-.28],[-.48,-.65],[-.24,-.48],[0,-1],[.27,-.47],[.62,-.63],[.53,-.26],[1,-.28],[.7,.28],[.8,.47],[.1,.48],[0,.59],[-.7,.45]],'#c94a27','#8e3626',.09);
    d.line([0,.9],[0,-.54],'#ffcf65',.09);
  },r);
}
function bookScene(d,t){
  const z=e(t,57.59,58.8)-.78*e(t,60.69,61.62), flip=e(t,59.12,60.19),place=e(t,60.22,61.36);
  bg(d,z,()=>setKitchen(d,t,true));
  const p=actor(4,t,43+42*e(t,57.4,58.54),6,6+3*S(13*t)*(1-z),{open:64*e(t,57.69,58.2),arch:96,smile:86,mouth:31*(1-z),down:64});
  const j=solve(p);
  const x=95+32*place,y=-139+9*place-3*S(place*pi);
  const lift=S(flip*pi),tip=[x+49*C(flip*pi),y-8-44*lift];
  const reach=e(t,57.76,58.94), release=e(t,60.24,60.65);
  const handAt=between(between([43,-167],tip,reach),[32+14*place,-162],release);
  const finger=grip(handAt,{kind:'pinch',angle:12-29*lift,close:reach-release,size:.89});
  const support=grip([x-37,y+18],{kind:'hold',angle:10,size:.87});
  const center={x:48+place*57,y:-222,scale:3.53-.98*place};
  camera(d,center,{x:x-6+8*C(flip*pi),y:y-5-10*lift,scale:7.48},z,()=>{
    drawSide(d,p,j,{hideArms:[0,1]});
    if(t>60.35){
      const v=actor(1,t,-54,-4,-6,{open:85,look:-60,smile:35,down:69});
      d.tr(252-31*place,-17*place,0,()=>drawSide(d,v),.94);
    }
    wood(d,-163);
    maple(d,6,-88,8);maple(d,26,-92,4.8);
    armTo(d,j.b,support,{far:true,elbow:[35+15*place,-148]});
    support.back(d);
    d.tr(x,y,0,()=>{
      d.oval(0,24,59,8,'#391a2247');
      d.box(-56,-23,112,48,'#84452b',4,'#3a2531',2.3);
      for(let i=2;i>=0;i--)d.box(-53,-23+2*i,106,42,'#e3c58d',3,'#946141',.8);
      d.box(-52,-23,104,42,'#ffedbd',2,'#c29f63',1);
      d.box(-.6,-23,52.6,42,'#fff2ce',2);
      for(let i=0;i<4;i++)d.line([-44,-12+i*6],[-11-4*(i%2),-12+i*6],'#c69c68',1.4);
      label(d,26,-14,'NƯỚC DÙNG',5.8,brown);
      d.path([[12,-2],[16,13,35,13,39,-2]],'#395759',1.1,'#83c1bb',true);
      d.oval(25.5,-2,13.5,3.3,'#d68336','#515148',1);
      for(let j=0;j<3;j++)d.line([21+j*5,-1],[21+j*5,-2],'#96c951',2);
      d.line([1,-23],[1,19],'#ac7e55',1);
      const dx=51*C(flip*pi),b=-13*lift;
      if(Math.abs(dx)>1){
        d.path([[0,-23],[dx*.5,-25-32*lift,dx,-22-43*lift],[dx+1,16-47*lift],[dx*.5,17-28*lift,0,19]],'#866247',1.4,flip<.5?'#fff9e3':'#fff1c4',true);
        for(let k=0;k<4;k++)d.line([dx*.17,-14+k*6+b*.7],[dx*.83,-14+k*6-37*lift],'#ccb287',1.3);
        if(flip<.5)maple(d,dx*.69,6-33*lift,6.1);
      }else d.line([0,17],[dx,-63],'#efe4b4',2.7);
    });
    support.front(d);
    armTo(d,j.a,finger,{elbow:[-17+68*reach*(1-flip),-170-24*lift-8*release]});
    finger.draw(d);
  });
}
function market(d){
  d.box(-500,-670,1100,970,grad(d,-450,310,'#ffeac8','#9bd7cd'),0);
  for(let n=-3;n<=4;n++){
    const x=n*95+8;
    d.box(x,-498,94,319,'#e1f0df',5,'#81a9a7',3);
    for(let j=0;j<4;j++){
      for(let k=0;k<4;k++){
        d.box(x+7+k*21,-455+68*j,17,32,['#eeb86b','#a3c09b','#ee8578','#8dbacc'][(n+8+j+k)%4],3);
        d.box(x+8+k*21,-448+68*j,15,10,'#fff2ce',1);
      }
      d.box(x,-424+j*68,95,6,'#83b4ae',1);
    }
  }
  d.box(126,-412,48,45,'#317666',8,'#fffce2',3);label(d,150,-390,'2',28,'#ffffff');
  d.box(-660,-157,1050,550,'#bad7d3',0);
}
function coupon(d,x,y,r,n){
  d.tr(x,y,r,()=>{
    const bg=['#ffcf4c','#89dcb7','#ff866a','#ffe387'][n];
    d.box(-29,-17,59,34,bg,3,'#562d32',1.5);
    d.box(-26,-14,53,28,null,2,'#fffaf1',.65);
    d.line([14,-16],[14,16],'#63382f',.7);
    for(let i=0;i<8;i++)d.line([17,-11+3*i],[25,-11+3*i],'#543337',i%3===1?1.6:.8);
    label(d,-5,.4,['10%','5%','15%','20%'][n],12.2,'#5c2632');
  });
}
function couponsScene(d,t){
  const z=e(t,16.85,17.78),open=e(t,17.2,18.25);
  bg(d,z,()=>market(d));
  const p=actor(4,t,-44-34*open,-4,-5,{open:63*blink(t,17.1),look:-44,down:84,smile:15,quirk:56});
  const j=solve(p);
  const shift=e(t,18.5,19.39), hesitate=e(t,19.77,20.18);
  const x=-79-6*open,y=-158+2*S(7*t);
  const stack=grip([x+18,y+15],{kind:'hold',angle:176,flip:true,size:.87});
  const topX=x-18*open-17*shift+13*hesitate, topY=y-17*open-31*shift+11*hesitate;
  const rot=8+7*open-25*shift+12*hesitate;
  const alpha=rot*pi/180;
  const pick=grip([topX+24*C(alpha),topY+24*S(alpha)],{kind:'pinch',angle:173+8*shift,flip:true,size:1.02,close:e(t,16.65,17.2)});
  camera(d,{x:-61,y:-230,scale:3.26},{x:-90-5*shift,y:-162-10*shift,scale:7.5},z,()=>{
    const teu=actor(0,t,-55,0,-3,{look:-70,open:84,smile:-53});
    d.tr(130,-42,0,()=>drawSide(d,teu),.87);
    armTo(d,j.a,stack,{bend:-1,far:true});
    drawSide(d,p,j,{hideArms:[0,1]});
    d.box(-400,-102,800,280,'#568280',1);
    d.box(-400,-99,800,65,'#2c4b54',0);
    d.box(-400,-96,800,4,'#fff1c8',1);
    d.box(-209,-123,84,18,'#eaae68',5,ink,1.7);
    stack.back(d);
    coupon(d,x+2,y+3,-8-open*13,1);
    coupon(d,x-9*open,y,2+open*4,3);
    coupon(d,x-13*open,y-7*open,5+11*open,2);
    stack.front(d);
    armTo(d,j.b,pick,{elbow:[-7-17*shift,-176-15*shift],bend:-1});
    pick.back(d);
    coupon(d,topX,topY,rot,0);
    pick.front(d);
  });
}

function rugScene(d,t){
  const z=e(t,33.35,34.1)-.64*e(t,35.28,35.76), push=e(t,34.0,35.43);
  bg(d,z,()=>{
    d.box(-600,-550,1270,870,grad(d,-400,260,'#ffeaba','#f1d3a8'),0);
    d.box(78,-330,144,147,'#aae1eb',2,'#fff8db',7);
    d.box(147,-330,6,147,'#fff8db',1);
    d.box(-480,-80,1050,22,'#c4834a',0);
  });
  const lean=23+14*push;
  const p=actor(3,t,84,lean,11,{open:60*blink(t,33.6),smile:26,look:63,down:95});
  p.y=-62+5*push;p.x=13*push;
  p.L=[-68,-8];p.R=[13,-6];p.aK=[-12,-3];p.bK=[29,-52];p.soles=[17,0];
  const j=solve(p);
  const x=92+85*push,r=32-14*push,y=-r+1,roll=push*192;
  const palm=grip([x-r*.76,y-r*.67],{kind:'press',angle:38-9*push,close:e(t,33.46,33.87),size:.92});
  const far=grip([x-r*.36+6,y-r*.41-29],{kind:'press',angle:42,size:.83});
  camera(d,{x:72+47*push,y:-126,scale:3.3},{x:x-20,y:-41,scale:6.85},z,()=>{
    wood(d,-71,true);
    d.tr(-100,-15,0,()=>{
      d.box(-45,-73,86,75,'#c68f53',3,'#734124',2);
      d.box(-10,-72,17,25,'#e3bb83',1);
    });
    d.oval(29,8,94,10,'#8f534441');
    armTo(d,j.b,far,{elbow:[j.b[0]+22+26*push,-103],far:true});
    drawSide(d,p,j,{hideArms:[0,1]});
    d.poly([[56,-35],[x+9,-35],[x,4],[43,4]],'#c63a57','#842541',2);
    d.line([51,1],[x,1],'#ffaca2',2.4);
    for(let pos=67;pos<x-8;pos+=26)
      d.poly([[pos,-13],[pos+6,-19],[pos+12,-13],[pos+6,-7]],'#ffbf85');
    d.oval(x+2,4,r*1.13,4,'#6f332f4d');
    d.tr(x,y,0,()=>{
      d.path([[-r,0],[-r+1,-44,r+3,-68,r+4,-31],[r,0]],'#79213d',2,'#aa2346',true);
      d.oval(5,-31,r*.94,r*.55,'#b3284e','#7f263e',2);
      d.poly([[-r,0],[-r*.94+5,-31],[r*.94+5,-31],[r,0]],'#bd3254');
      for(let i=0;i<7;i++){
        const a=roll*pi/180+i*2*pi/7;
        if(S(a)<0)d.line([C(a)*r*.92+5,-31],[C(a)*r,0],i%2?'#ef8d85':'#dd5e70',2.6);
      }
      d.oval(0,0,r,r,'#ffb3a2','#6e213d',2.4);
      const turns=2.75-push*1.3;
      const spiral=Array.from({length:87},(_,i)=>{
        const a=roll*pi/180+i/86*turns*pi*2,rr=(.065+.84*i/86)*r;
        return [rr*C(a),rr*S(a)];
      });
      d.path(spiral,'#a42548',2.5);
    });
    armTo(d,j.a,palm,{elbow:[j.a[0]-3+43*push,-89]});palm.draw(d);
    far.draw(d);
  },[540,927]);
}
function busScene(d,t){
  const push=e(t,21.22,21.86), pull=e(t,22.03,22.88);
  const z=e(t,20.44,21.08)-e(t,21.96,22.83);
  const pane=e(t,22.52,24.67);
  const p=actor(1,t,-49-39*e(t,21.63,22.52),-4,-5+3*push,{open:69*blink(t,21.7),smile:10+18*pull,glassesY:6-8*push,look:-47-19*pull});
  const j=solve(p);
  const lens=glassesPoint(p,p.f.glassesY);
  const spot=between(between([36,-184],lens,e(t,20.47,21.2)),[-126,-261-8*pull],pull);
  spot[0]+=17*S(pi*Math.sqrt(pull))*(1-pull);
  spot[1]+=43*S(pi*pull);
  const hand=grip(spot,{kind:'point',angle:-64-7*push-69*pull,size:.88,flip:false});
  const wide={x:-40-57*pane,y:-232+45*pane,scale:3.53-1.01*pane};
  camera(d,wide,{x:lens[0]-4,y:lens[1]+1,scale:8.17},z,()=>{
    d.box(-580,-780,1190,1050,'#b1e5df',0);
    d.box(-368,-456,519,258,'#146374',12,ink,3);
    d.box(-360,-446,504,239,grad(d,-446,209,'#6ccbde','#fff3b6'),6);
    for(let i=0;i<11;i++){
      const x=i*49-359;
      d.box(x,-304-17*S(i*4),42,70+17*S(i*4),i%2?'#7195ae':'#87abba',2);
    }
    d.box(-360,-252,504,45,'#768891',0);
    d.box(-360,-252,504,6,'#f8e7c9',0);
    for(let j=0;j<4;j++){
      d.box(-178+82*j,-331,7,78,'#8b5636',2);
      d.oval(-175+82*j,-347,24,36,'#4f9a67','#286655',2.1);
    }
    d.box(-217,-359,6,105,'#244256',2);
    d.box(-230,-373,32,69,'#203448',6,'#fce7ae',1.6);
    for(let i=0;i<3;i++)d.dot(-214,-359+21*i,8,i?'#485665':'#fd4039');
    d.dot(-216,-361,3,'#ffbc96');
    d.g.save();d.g.beginPath();d.g.rect(-360,-446,504,239);d.g.clip();
    const bx=-178+329*e(t,20.48,22.61);
    d.box(bx,-373,330,136,'#d84339',14,'#842f25',3);
    d.box(bx,-271,330,11,'#ffd975',1);
    for(let i=0;i<5;i++)d.box(bx+16+62*i,-356,50,59,'#c4e8e9',4,'#742831',2);
    d.g.restore();
    d.poly([[-240,-445],[-169,-445],[-337,-208],[-360,-208],[-360,-257]],'#fffbd431');
    d.box(-367,-205,518,10,'#124453',1);
    d.line([-390,-476],[184,-476],ink,4);
    for(const x of [-281,-104,97]){
      d.box(x-2,-478,4,38,ink,2);
      d.oval(x,-430,10,10,null,'#ee9822',4);
    }
    d.box(-400,1,800,250,'#78bdb3',0);
    d.box(-11,-85,16,88,'#276372',3,ink,3);
    d.box(-30,-4,54,7,'#276372',3,ink,2);
    d.box(-33,-203,116,119,'#166c83',17,ink,3);
    d.box(-29,-199,107,66,'#26889b',16);
    d.box(-91,-107,159,34,'#1f8791',12,ink,3);
    p.L=[-84,-5];p.R=[-57,-5];p.aK=[-86,-100];p.bK=[-58,-94];
    p.A=[-66,-119];p.aE=[-27,-142];
    drawSide(d,p,solve(p),{hideArms:[1]});
    armTo(d,j.b,hand,{elbow:between([48,-185],[-47,-202],pull)});hand.draw(d);
  });
}

export const shots={18:jarScene,19:bookScene,20:couponsScene,21:rugScene,22:busScene};
