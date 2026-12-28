import {S,C,PI,TAU,frac,tint} from './may.mjs'

export function flora(b){
 const {T,R,Q,night,ink,box,oval,dot,path,line,at,glow,color}=b
 function leaves(x,y,s,a,c,n=8){
  at(x,y,s,()=>{
   line([[0,0],[30,7,52,36,100,12]],c,2)
   for(let i=0;i<n;i++){
    const u=i/n,dx=10+u*83,dy=14*S(u*2.7)+5,side=i%2?1:-1
    at(dx,dy,.85+.25*S(PI*u),()=>{
     path([[0,0],[2,-13,20,-13,34,0],[16,9,8,9,0,0]],c)
     line([[0,0],[11,-2,25,0]],'#f5ffcd31',1)
    },side*.91+.4-u*.8)
   }
  },a)
 }
 function bush(x,y,s,co='#347660',seed=1){
  at(x,y,s,()=>{
   for(let i=0;i<14;i++){
    const r=14+12*R(i+seed),u=Q(i+seed*43)
    const cy=-r*.6-20*(1-u*u)*R(i+52)
    const xx=u*56
    dot(xx,cy,r,color(tint(co,'#103b4a',.12+.28*R(i+seed+9))))
    oval(xx+2,cy-r*.31,r*.88,r*.60,color(tint(co,'#e4ef8a',R(i+seed)*.25)),.1)
   }
   for(let j=0;j<26;j++)oval(Q(42+j)*60,-12-25*R(j+7),5,2.4,'#eaffb343',Q(j))
  })
 }
 function tree(x,y,s,co='#438e62',seed=3){
  at(x,y,s,()=>{
   const bark=color('#694538')
   path([[-20,2],[-9,-29,-15,-95,-12,-134],[-8,-166,3,-225],[12,-201],[5,-142,18,-131],[8,-57,14,-20,25,3]],bark)
   line([[1,-3],[-6,-86,6,-139]],'#ffce8545',3)
   for(let j=0;j<6;j++){
    const dx=(j%2?1:-1)*(50+R(j*8+seed)*40),dy=-147-15*j
    line([[0,dy+69],[dx*.72,dy+50,dx,dy]],bark,8)
    bush(dx,dy+14,1.08,co,seed+j)
   }
   bush(0,-198,1.57,tint(co,'#deef80',.16),seed)
   bush(14,-244,1.1,tint(co,'#d5ef75',.25),seed+15)
  })
 }
 function grass(x,y,s=1,co='#4d924b'){
  at(x,y,s,()=>{for(let n=0;n<11;n++){
   const h=13+R(n+32)*32,v=Q(n)*39
   path([[v*.23,0],[v*.28,-h*.8,v+3*S(T+n),-h],[v*.4,-h*.5,v*.23+7,0]],color(tint(co,'#deec6b',R(n-6)*.35)))
  }})
 }
 function flower(x,y,r,c='#fff5d3',count=5){
  for(let j=0;j<count;j++){const a=TAU*j/count;oval(x+C(a)*r*.60,y+S(a)*r*.60,r*.63,r*.38,c,a)}
  dot(x,y,r*.36,'#ffbe44')
 }
 function pine(x,y,s,c){
  at(x,y,s,()=>{
   box(-5,-211,10,212,color('#6b3d34'))
   for(let n=0;n<6;n++){
    const w=62-8*n,z=-18-n*33
    const points=[[0,z-105]]
    for(let j=-5;j<=5;j++)points.push([j*w/5,z+(j%2?0:-11)-Math.abs(j)*2])
    path(points,tint(c,'#8fbd9b',n*.031))
    path([[1,z-105],[w,z-10],[w*.4,z-21],[w*.22,z-9],[-1,z-19]],'#091f3730')
   }
  })
 }
 function palm(x,y,s){
  at(x,y,s,()=>{
   const co=color('#815039')
   path([[-22,0],[18,-83,-4,-225,-46,-294],[-34,-299],[17,-239,30,-67,14,0]],co)
   for(let j=0;j<10;j++)line([[-2-j*j*.35,-20-26*j],[14-j*j*.37,-16-26*j]],'#e9a46486',4)
   at(-40,-290,1,()=>{
    for(let k=0;k<8;k++){
     const v=k%2?1:-1,l=180-12*k+26*R(k),dy=-62+k*27
     const arc=u=>dy*u-78*S(PI*u)
     const points=Array.from({length:24},(_,j)=>[v*l*j/23,arc(j/23)])
     for(let j=12;j>=0;j--){
      const a=j/13,yy=arc(a)
      points.push([v*l*a,yy+36*S(a*PI)],[v*l*(a-.023),yy+22*S(a*PI)])
     }
     path(points,color(k<3?'#489364':k<6?'#24795c':'#14594f'))
     line(points.slice(0,23),color('#378661'),2)
    }
    dot(-8,6,11,'#7d4e28');dot(10,5,10,'#9b673e')
   },.05*S(T))
  },0,s); 
 }
 function garland(co='#235b49',blossom=false){
  for(const side of [-1,1]){
   at(side*278,-25,1,()=>{
    const v=color(co)
    line([[0,0],[32,74,124,111,205,83]],v,14)
    for(let i=0;i<8;i++){
     const x=17+22*i,y=56+40*S(i/7*2.5)
     leaves(x,y,1.08-i*.06,i%2===0?1.1+.08*S(T+i):-.85,v)
     if(blossom&&i<6)for(let j=0;j<6;j++)flower(x+18*Q(j+71*i),y+31*Q(j+i*26)+28,9+3*Q(j),j%2?'#f38388':'#faab8a')
    }
   },0,1)
   if(side===-1)continue
  }
 }
 return {leaves,bush,grass,tree,flower,pine,palm,garland}
}
export function sky(b,id){
 const {T,p,W,H,cam,R,Q,night,late,top,bottom,sun,mist,hill,box,dot,line,path,glow,plane,grad,oval,fog,color}=b
 const y=cam.y0
 box(0,0,W,H,grad(-38,y+80,top,bottom,bottom))
 box(0,0,W,H,grad(-30,Math.max(260,y+58),top,tint(top,bottom,.50),bottom))
 plane(4200,()=>{
  const sx=night?92:late?96:117,sy=night?153:late?293:p.light==='noon'?114:209
  if(night)for(let i=0;i<250;i++)dot(Q(i)*1280,R(i+1)*740-270,.5+1.2*R(i+123),'#fff6c3be')
  glow(sx,sy,night?98:222,night?'#faf9c177':'#ffefacbe');dot(sx,sy,night?31:late?48:41,sun)
  if(night){
   dot(sx-8,sy-9,5,'#e9db9a80');dot(sx+10,sy+11,7,'#d7d19865')
  }
  for(let j=0;j<22;j++){
   const x=-1390+((j*137+Q(j+2)*50+T*(1.5+R(j)))%2800),y=-93+R(j+15)*478
   const r=42+R(j+90)*90,c=night?'#d2d4f033':'#fffbea9a'
   path([[x-r,y],[x-r*.93,y-13,x-r*.61,y-10],[x-r*.4,y-r*.46,x+r*.1,y-r*.37,x+r*.24,y-12],[x+r*.79,y-15,x+r*.8,y-5,x+r,y],[x+r*.8,y+2,x-r,y]],c)
   oval(x+r*.46,y+10,r*.49,2,c)
  }
 })
 if(!['tram','bien','rung'].includes(id)){
  for(let j=0;j<3;j++)plane([2600,1540,990][j],()=>{
   const pts=[[-2100,620]],base=310+j*60
   for(let i=-13;i<=13;i++){
    const x=i*165,y=base+Q(j*19+i)*57
    pts.push([x-88,y+69,x-63,y-41,x,y],[x+51,y+38,x+71,y+53])
   }
   pts.push([2250,640])
   path(pts,fog(tint(mist,hill,j*.43),1.55-j*.53))
  })
 }
 if(!night)plane(1800,()=>{
  for(let i=0;i<5;i++){
   const x=frac(.38+T*.011)*1040-514-19*i,y=209+12*S(T*.4)+i*10+Q(i)*7
   const dy=4*S(T*4+i)
   line([[x-9,y-dy-3],[x-4,y-4,x,y],[x+4,y-5,x+9,y-4-dy]],color('#465972'),1.65)
  }
 })
}
function water(b,beach){
 const {sea,night,box,oval,path,line,plane,grad,T,R,Q,late}=b
 plane(930,()=>{
  box(-2100,beach?435:485,4200,1550,grad(432,400,night?'#526c90':beach?'#3a88b1':'#539b98',sea,night?'#142f4d':beach?'#67e1d4':'#8ed2bc'))
  for(let i=0;i<320;i++){
   const x=Q(i+573)*1150+9*S(i+T),y=(beach?438:488)+335*R(i+91)**2
   oval(x,y,(5+R(i)*32)*(.88+.12*S(T+i)),.7+R(i-3)*1.2,i%3?'#ebffff6a':'#19507235')
  }
  for(let i=0;i<45;i++){
   const x=113+Q(i)*42+5*S(i+T*.5),y=(beach?439:490)+R(i+13)*150
   oval(x,y,12+8*S(T*1.3+i),1.4,late?'#ffd98ac7':'#fffed97a')
  }
 })
}
function lotus(b,x,y,s){
 const {at,line,path,oval,dot,color,T}=b
 at(x,y+1.6*S(T+x),s,()=>{
  line([[0,1],[3,-14,-2,-38]],color('#236854'),2)
  oval(0,0,32,7,color('#317956'))
  oval(-5,-3,27,5,color('#88b95b'))
  for(let i=-3;i<=3;i++)at(-2,-33,1,()=>{
   path([[-1,1],[-12,-5,-6,-20,1,-24],[9,-13,10,-4,-1,1]],i%2?'#ff80a3':'#ffd5cf','#dd7082',.7)
  },i*.49+.045*S(T+x))
  oval(-2,-35,6,3,'#ffce4a')
 })
}
export function nature(b,id,L){
 const {cam,p,T,W,H,night,late,R,Q,ink,mist,hill,sea,box,dot,line,oval,path,grad,glow,at,alpha,plane,sprite,point,ground,block,shadow,fog,color}=b
 const {tree,pine,palm,leaves,grass,bush,flower}=flora(b)
 if(L==='far')sky(b,id)
 if(id==='sen'){
  if(L==='midbg'){
   plane(750,()=>{
    for(let j=-14;j<=14;j++)bush(j*83,501,.74+R(j)*.76,'#43866b',j)
   })
   water(b,false)
   plane(540,()=>{
    at(-142+T*1.3,530+1.6*S(T*1.7),.87,()=>{
     oval(0,4,102,7,'#29545c65')
     line([[-8,1],[38,-62]],'#754736',4)
     path([[-65,-13],[-54,-71,15,-79,32,-13]],'#e7b977','#663f35',2)
     path([[-25,-13],[-24,-59,12,-61,21,-13]],'#694c38')
     line([[-44,-15],[-40,-50,-25,-57,-8,-57]],'#a27352',2)
     path([[-96,-27],[-18,-12,47,-13,92,-30],[75,-1,54,4,43,4],[-65,4],[-88,-1,-96,-27]],'#854733','#583538',2)
     line([[-88,-21],[-13,-8,48,-10,86,-24]],'#ffbb72',4)
    })
    for(let j=0;j<48;j++)lotus(b,Q(j+43)*900,575+R(98+j)*220,.35+R(j+19)*.76)
   })
  }
  if(L==='floor'){
   for(let i=0;i<27;i++){
    const x=(i%2?-1:1)*(228+R(i)*198),z=275-R(i+9)*625
    sprite(x,z,()=>lotus(b,0,0,1.24),1,-10)
   }
   for(let i=0;i<24;i++){
    const z=348-i*53
    block(0,-10,z,390+Q(i)*6,10,52,color(i%3?'#cc8a50':'#d69960'),'#825037')
    for(let j=0;j<6;j++){
     const x=Q(i*21+j)*145
     ground([[x-45,z+3*j],[x+43,z+4*j],[x+3,z+6+3*j]],'#7c433528')
    }
    for(let x of [-166,166]){const a=point(x,0,z);dot(a.x,a.y,2.5*a.s,'#57393087')}
   }
   for(const side of [-1,1]){
    for(let z=320;z>=-220;z-=235){
     const x=side*171
     shadow(x,z,27);sprite(x,z,()=>{
      box(-13,-112,26,121,color('#905338'),4,'#673c2f',2)
      box(-8,-108,5,110,'#ffc57752',2)
      oval(0,-111,13,5,'#e9b47b',0,'#77482f')
      for(let i=0;i<4;i++)box(-15,-92+5*i,30,4,'#ffd490',2)
     })
    }
    const a=[320,85,-150].map(z=>point(side*171,87,z))
    for(let i=1;i<3;i++)line([[a[i-1].x,a[i-1].y],[(a[i-1].x+a[i].x)/2,a[i].y+25,a[i].x,a[i].y]],color('#906443'),4)
   }
  }
  if(L==='fg')plane(-258,()=>{
   
   for(let j=0;j<12;j++)leaves(-455+j*36,-32+Q(j)*50,1.6+R(j),1.4+.09*S(T+j),color(j%2?'#1b6050':'#29775b'))
   for(let j=0;j<6;j++)leaves(301+j*34,808+j*23,1.32,2.46+.1*S(T),color('#10534b'))
   for(let j=0;j<5;j++)leaves(-288-j*31,830+j*22,1.64,.93+.09*S(T),color('#125853'))
  })
 }
 if(id==='bien'){
  if(L==='midbg'){
   water(b,true)
   plane(1200,()=>{
    path([[40,453],[126,420,179,365,249,415],[330,429,440,414,540,454]],color('#4d8974'))
    at(157,410,.91,()=>{
     path([[-22,0],[-11,-133],[12,-133],[22,0]],'#fff3d2',ink,2)
     for(let j=0;j<3;j++){
      const h=-119+j*39,r=12+3.1*j;path([[-r,h],[r,h],[r+1.5,h+18],[-r-1.5,h+18]],'#db5143')
     }
     box(-21,-141,42,10,ink,2);box(-14,-166,28,25,'#ffd475',1,ink,3)
     path([[-23,-166],[0,-190],[23,-166]],'#d85141',ink,2)
     if(night||late){glow(0,-154,50,'#fff79ed0');path([[-12,-158],[-440,-196],[-466,-100],[-13,-149]],'#fff8b943')}
    })
    for(let j=0;j<2;j++)at(-135+j*64+T*3,489-j*25,.73-j*.32,()=>{
     line([[0,0],[0,-93]],ink,2)
     path([[3,-87],[7,-77,26,-40,32,-15],[3,-15]],'#fff9d8')
     path([[-4,-83],[-4,-16],[-44,-16]],'#fa734c')
     path([[-48,-10],[32,-10],[22,0],[-32,0]],ink)
    })
   })
  }
  if(L==='floor')plane(35,()=>{
   for(let j=0;j<3;j++){
    const y=559+j*20+8*S(T*.75),arr=[[-1880,y]]
    for(let i=-17;i<=17;i++)arr.push([105*i-60,y+S(i*31+T)*25,105*i,y+S(i*2+T+5*j)*8])
    path([...arr,[1850,1600],[-1880,1600]],[night?'#386281':'#b4f4dd','#fff7df',grad(549,492,color('#eabc78'),color('#ffde9a'),color('#eeb379'))][j])
   }
   for(let j=0;j<180;j++)oval(Q(j)*890,645+R(j+52)*430,1+R(j)*4,1.4,'#ad744240')
  })
  if(L==='mid'){
   shadow(-194,213,160);sprite(-194,215,()=>palm(0,0,1.35))
   shadow(246,125,109);sprite(239,128,()=>{
    line([[0,0],[15,-207]],color('#ad7d65'),6)
    for(let i=-3;i<3;i++)path([[14,-222],[16+35*i,-207,15+39*i,-167],[34+40*i,-149,54+39*i,-167],[36+34*i,-211,14,-222]],i%2?'#ff675a':'#fff0c3',ink,1.2)
    line([[-52,-11],[-86,-80],[-44,-45],[18,-43],[5,-14]],color('#86503a'),6)
    path([[-89,-83],[-49,-34],[16,-39],[-54,-52]],'#58bcbc')
   })
  }
  if(L==='fg')plane(-218,()=>{
   for(let j=0;j<9;j++)grass(182+j*34,937+R(j)*56,3.3)
   for(let j=0;j<7;j++)leaves(-254+j*17,-9+j*5,1.8,.12+.25*j+.1*S(T),color('#155d57'))
   at(-169,867,1,()=>{const pts=Array.from({length:10},(_,i)=>[C(i*PI/5)*(i%2?13:36),S(i*PI/5)*(i%2?10:26)]);path(pts,'#f2764f','#ad543c',1.6);dot(0,0,4,'#ffb879')})
  })
 }
 if(id==='rung'||id==='doi'){
  const forest=id==='rung'
  if(L==='midbg'){
   if(forest){
    for(let j=0;j<3;j++)plane(1390-435*j,()=>{
     for(let i=-13;i<=13;i++)pine(i*87+25*Q(i+j),505+56*j,.4+.43*j+.51*R(93*i+17*j),fog(color(['#4a9783','#317162','#15463f'][j]),1.45-j*.63))
    })
   }else{
    plane(736,()=>{
     for(let j=0;j<14;j++){
      const y=406+17*j,arr=[[-1450,y]]
      for(let x=-1350;x<=1440;x+=30)arr.push([x,y+30*S(x*.008+j*.38)+21*C(x*.016-j*.1)])
      path([...arr,[1520,710],[-1480,710]],color(['#518863','#81b253','#b8cd63','#94b65c'][j%4]),'#f7ea8340',2.5)
     }
     at(-95,436,.84,()=>{
      tree(-85,6,.48)
      box(-67,-63,140,63,'#f9ce83');box(12,-48,28,48,color('#934838'))
      path([[-83,-50],[-48,-92],[40,-92],[92,-50]],'#a74435','#643535',2)
      box(-55,-43,40,25,'#456356',2)
     })
    })
   }
  }
  if(L==='floor'){
   const y=point(0,0,605).y
   box(-3,y,W+6,H+360,grad(y,400,color(forest?'#4d7963':'#b5cd6a'),color(forest?'#294947':'#669849')))
   if(!forest){
    for(let j=0;j<12;j++)for(const side of [-1,1]){
     const z=490-j*78
     for(let i=0;i<8;i++)sprite(side*(182+34*i+55*S(.4*j)),z,()=>bush(0,0,.53,j%2?'#5a943d':'#71a638',i*j+1))
    }
   }
   const points=[]
   for(const side of [1,-1])for(let i=0;i<=55;i++){
    const z=-600+(side===1?i:55-i)*22
    points.push([side*(forest?222:149)-z*.089+37*S(z*.008),z])
   }
   ground(points,color(forest?'#ae946b':'#e1b271'))
   for(let j=0;j<88;j++){
    const a=point(Q(j)*284,0,540-980*R(j+22))
    oval(a.x,a.y,3+R(j)*13,2,'#562d203b',Q(j)*.2)
   }
  }
  if(L==='mid'){
   if(forest){
    for(let x of [-408,-264,296,454])sprite(x,250,()=>pine(0,0,2.18+R(x),color('#265a51')))
    shadow(-140,178,185);sprite(-144,179,()=>{
     path([[-157,0],[-48,-162],[84,-162],[176,0]],color('#e16d31'),ink,2)
     path([[-13,0],[84,-162],[176,0]],'#ffcc57',ink,2.2)
     path([[14,0],[84,-151],[140,0]],'#8d3d39')
     path([[38,0],[87,-135],[86,0]],'#ff9531');glow(80,-32,95,'#ffbf45aa')
     line([[-170,2],[-49,-167],[86,-167],[183,1]],'#ffcf82',4)
    })
    shadow(158,-12,58);sprite(158,-12,()=>{
     glow(0,-30,158+12*S(T*4),'#ffad37bf')
     line([[-43,-4],[30,-24]],'#683531',14);line([[-42,-23],[35,1]],'#894431',15)
     for(let i=0;i<4;i++)at((i-1.5)*9,-10,1,()=>path([[-12,0],[-22,-26,2,-44,2+8*S(T*4+i),-53-16*S(T*5+i)],[14,-26,29,-6,2,0]],i%2?'#ffbe32':'#ff772b'),.15*S(T*5+i))
     oval(1,-27,12,20,'#fff697')
     for(let i=0;i<11;i++){const u=frac(.53*T+i*.31);dot(Q(i)*18+9*S(u*6+i),-33-u*117,2*(1-u),'#ffdc71')}
    })
   }else{
    shadow(229,98,114);sprite(229,98,()=>tree(0,0,1.55,'#468447'))
   }
  }
  if(L==='fg')plane(-260,()=>{
   for(let j=0;j<10;j++){
    const x=(j%2?-1:1)*(172+36*j)
    if(forest)box(x*1.62,-960,61,1850,color('#492f2a'))
    bush(x,1020+Q(j)*50,1.78,forest?'#1a4e48':'#2c6734',j)
    grass(x,935+R(j)*42,2.3,forest?'#287550':'#5b9138')
    flower(x+18,928,8,forest?'#dab8ff':'#fff4bc')
   }
   if(forest)for(let j=0;j<9;j++)leaves(222+42*j,40+Q(j)*100,1.65,2.24+.09*S(T),color('#22443e'))
  })
 }
}
