import {S,C,PI,TAU,frac,tint} from './may.mjs'
import {flora,sky} from './thien-nhien.mjs'

function fittings(b){
 const {T,R,Q,night,late,ink,box,dot,line,oval,glow,path,at,color,block,grad,ground,point,cam}=b
 const wood=color('#895544'),shadow=color('#503b3b'),light=night||late?'#ffd477':'#97d1c9'
 function pane(x,y,w,h,lit=night||late){
  box(x-5,y-5,w+10,h+13,shadow,3)
  box(x,y,w,h,grad(y,h,lit?'#ffa753':'#6cb6c5',lit?'#ffe8a5':'#d7eee0'))
  path([[x,y],[x+w*.62,y],[x,y+h*.59]],'#ffffff38')
  box(x+w*.47,y,4,h,wood);box(x,y+h*.53,w,4,wood)
  box(x-9,y+h+5,w+18,7,wood,2)
  if(lit)glow(x+w*.5,y+h*.5,w,'#ffc36144')
 }
 function lantern(x,y,s,col='#e84b3e',wire=44){
  at(x,y,s,()=>{
   line([[0,-wire],[0,0]],'#532f37',2)
   if(night||late)glow(0,28,101,'#ffad3c99')
   box(-9,-4,18,68,'#733439',3)
   const fill=grad(0,60,col,tint(col,'#ffd675',.57),col)
   oval(0,29,25,29,fill,0,'#a74033',1.6)
   for(let i=-2;i<=2;i++)line([[i*3,1],[i*14,12,i*14,47,i*3,57]],'#8e3a3959',1.5)
   for(let i=0;i<5;i++)line([[0,63],[i*2.2-4,85]],'#f28f32',2.1)
   box(-9,58,18,5,'#f9c645')
  },.055*S(T*1.3+x))
 }
 function roof(x,y,w,h){
  path([[x-w*.5,y],[x-w*.43,y+5,x-w*.31,y-h],[x+w*.32,y-h],[x+w*.46,y+5,x+w*.5,y]],color('#9a4432'),shadow,3)
  for(let i=-10;i<=10;i++)line([[x+w*.031*i,y-h+3],[x+w*.043*i,y-6]],color(i%2?'#c4623e':'#af5336'),w*.013)
  line([[x-w*.5,y],[x-w*.43,y+5,x+w*.44,y+4,x+w*.5,y]],shadow,7)
  line([[x-w*.35,y-h],[x+w*.35,y-h]],color('#733735'),6)
 }
 function pathFloor(z,base,grid,step=105){
  const y=Math.min(point(0,0,z).y,point(-403,0,z).y,point(403,0,z).y)
  box(-5,y,cam.W+10,1800,grad(y,520,color(base),color(tint(base,'#99604e',.28))))
  for(let i=-19;i<=19;i++)ground([[i*step,z],[i*step,-993]],null,grid,1.65)
  for(let j=z;j>-981;j-=step*.72)ground([[-2000,j],[2000,j]],null,grid,1.7)
 }
 function pots(x,y,s,red=false){
  const {leaves,flower}=flora(b)
  at(x,y,s,()=>{
   for(let i=0;i<9;i++)leaves(0,-39,.63,-2.91+i*.315+.05*S(T+i),color(i%2?'#307858':'#649c44'))
   if(red)for(let j=0;j<13;j++)flower(47*Q(j),-66-R(63+j)*40,7+4*R(j),j%2?'#ff836e':'#ffc665')
   path([[-34,-45],[34,-45],[23,0],[-22,0]],color('#d7683d'),shadow,1.5)
   box(-39,-50,78,14,color('#e88657'),4,wood)
   line([[-21,-31],[-16,-10]],'#ffde8e88',5)
  })
 }
 return {wood,shadow,light,pane,lantern,roof,pathFloor,pots}
}
export function street(b,id,L){
 const {W,H,T,R,Q,night,late,top,ink,box,oval,dot,line,glow,path,at,grad,plane,ground,point,shadow,block,sprite,color,fog}=b
 const {tree,palm,bush,grass,flower,leaves}=flora(b),{wood,shadow:dark,pane,lantern,roof,pathFloor,pots}=fittings(b)
 if(L==='far')sky(b,id)
 if(id==='pho'){
  if(L==='midbg'){
   plane(520,()=>{
    for(let i=-6;i<=6;i++)at(i*260-24,617,1,()=>{
     const tall=301+R(i)*61
     box(-134,-tall,267,tall,color(['#efb849','#e28650','#e4ce89','#72b4a9'][(i+8)%4]))
     box(-133,-tall,264,30,'#743d314a')
     roof(0,-tall,301,58)
     for(let j=-1;j<=1;j++)pane(j*78-25,-tall+42,50,68)
     box(-137,-202,274,12,dark)
     for(let j=-7;j<=7;j++)box(j*17,-238,6,38,dark)
     box(-138,-244,276,8,dark)
     box(-135,-174,270,166,'#793c2d46')
     for(let k=-1;k<=1;k++){
      const x=79*k
      box(x-35,-159,72,159,dark,2)
      pane(x-26,-146,52,106)
      for(let q=-1;q<=1;q++)box(x+q*13,-148,4,112,wood)
     }
     roof(0,-162,298,37)
     for(let k of [-116,116])box(k,-169,8,165,dark)
     lantern(70,-130,.72,i%2?'#f16041':'#fcad26')
     for(let j=0;j<2;j++)bush(-86+j*47,-218,.52,'#2c7952',j)
     for(let j=0;j<15;j++)flower(Q(j)*50-69,-242+14*Q(i*33+j),5,j%2?'#fc7487':'#ffbaa1')
    })
   })
   plane(290,()=>{
    for(let row=0;row<2;row++){
     const y=row?130:18,dy=row?58:80
     line(Array.from({length:75},(_,i)=>{const x=(i-37)*35;return [x,y+dy*(1-(x/340)**2)]}),dark,2.1)
     for(let j=-5;j<=5;j++){
      const x=92*j+row*31,yy=y+dy*(1-(x/340)**2)
      lantern(x,yy+18,row?.63:.89,['#ef5431','#ffc24b','#de3946'][(j+row+6)%3],24)
     }
    }
   })
  }
  if(L==='floor'){
   pathFloor(494,'#e1b587','#65434252',91)
   for(let i=-3;i<=3;i++)block(i*243,0,430,242,16,32,color('#a97154'),dark)
   for(let j=-8;j<=8;j++){
    const q=point(j*90,0,280);oval(q.x,q.y,17,5,'#ffdb9c65')
   }
  }
  if(L==='mid'){
   shadow(231,102,123);sprite(231,102,()=>{
    pots(9,0,1.32,true);line([[12,-50],[11,-187,4,-295]],wood,7)
    lantern(2,-263,1.03)
   })
   shadow(-245,110,154);sprite(-242,113,()=>{
    box(-139,-120,202,114,color('#ab5b36'),7,dark,2.5)
    for(let j=0;j<11;j++)box(-128+j*17,-108,4,98,'#e9974d')
    box(-146,-125,214,15,wood,2);box(31,-298,8,188,dark)
    for(let j=0;j<34;j++)dot(Q(j)*87-39,-137-R(j+9)*20,11,j%3?'#ef8e2c':'#f6c346')
    for(let j=-6;j<3;j++)path([[j*29,-284],[j*29+28,-284],[j*29+39,-238],[j*29+25,-215,j*29+10,-238]],j%2?'#ba493a':'#fff1b6',dark,.8)
   })
  }
  if(L==='fg')plane(-258,()=>{
   for(let i=0;i<10;i++)leaves(-333+i*16,16+Q(i)*24,1.6,.67+Q(i)*1.5,color('#244b3e'))
   for(let i=0;i<46;i++)flower(-219+Q(i)*92,68+66*Q(i+5),14+Q(i+34)*6,i%2?'#f4567d':'#e33768')
   lantern(226,43,1.74,'#d43731',240)
   pots(-279,963,2.45,true);pots(316,959,2.22)
  })
 }
 if(id==='lang'){
  if(L==='midbg')plane(654,()=>{
   for(let i=-8;i<=8;i++)tree(i*137,496,.69+R(i)*.4,'#60904c',i)
   for(let i=-5;i<=5;i++)at(268*i+60,534,.87,()=>{
    box(-109,-113,226,112,color('#eac077'))
    pane(-82,-88,66,49)
    box(24,-95,58,95,dark);roof(0,-105,286,48)
   })
   box(-1760,521,3520,189,grad(510,180,color('#b5bd41'),color('#ffcf51')))
   for(let i=0;i<165;i++)oval(Q(i)*1110,531+R(i+32)*100,14+R(i+12)*23,2,i%2?'#ffee8c99':'#57813166')
  })
  if(L==='floor'){
   const y=point(0,0,592).y
   box(0,y,W,1630,grad(y,420,color('#d5c858'),color('#86a74b')))
   ground([[-117,682],[35,682],[303,223],[176,-70],[570,-609],[-640,-609],[-136,-70],[69,220]],color('#eab370'))
   for(let i=0;i<130;i++){
    const x=Q(i)*545,z=540-965*R(22+i),a=point(x,0,z)
    oval(a.x,a.y,9*a.s,1.9*a.s,'#a0603850')
   }
  }
  if(L==='mid'){
   shadow(-170,264,202)
   for(let x of [-311,-67])block(x,0,278,54,252,68,color('#d07e4d'),dark)
   sprite(-188,275,()=>{
    box(-138,-305,280,74,color('#ffd68c'),2,wood,3)
    box(-83,-290,166,46,color('#c06140'),1,wood,2)
    for(let i=-2;i<3;i++)flower(i*31,-267,9,'#fce578')
    roof(0,-300,355,69)
    lantern(71,-198,.86)
   })
   sprite(237,200,()=>tree(0,0,2.31,'#438255'))
   for(let j=0;j<9;j++)sprite(177+j*43,114-j*26,()=>{
    box(-7,-103,14,109,color('#ad7148'),4)
    box(-5,-81,62,12,wood);box(-5,-35,62,12,wood)
    grass(-19,-3,1.29)
   })
  }
  if(L==='fg')plane(-293,()=>{
   for(let j=0;j<17;j++){
    const x=(j%2?1:-1)*(184+R(j)*390),y=883+Q(j)*116
    grass(x,y,3.26);flower(x,y-47,17,j%2?'#fff9df':'#ffb644')
    leaves(-275+Q(j)*95,-32,2.12,R(j+12)*1.86,color('#285f44'))
   }
  })
 }
 if(id==='tram'){
  if(L==='midbg'){
   for(let n=0;n<2;n++)plane(1700-1100*n,()=>{
    for(let i=-12;i<=12;i++){
     const x=i*108-43,h=135+R(i+n*9)*265,y=564-h
     box(x,y,113,h+55,fog(color(i%2?'#8095ab':'#50859a'),1.6-n))
     for(let j=0;j<Math.floor(h/36);j++)for(let k=0;k<4;k++)box(x+6+k*26,y+9+j*36,17,18,night&&R(k+j*i)>.47?'#ffc671':'#e3fffb65',2)
    }
   })
   plane(392,()=>{
    box(-1890,558,3780,180,color('#616b7e'))
    for(let x=-1520;x<1530;x+=147)box(x,596,70,5,'#ffe6a6')
    for(let j=-4;j<=4;j++)tree(248*j-66,555,.78,'#41826a',j)
    const x=frac(.062*T+.15)*1910-936
    at(x,620,1,()=>{
     oval(0,0,310,11,'#11203961')
     box(-288,-190,576,176,'#d94330',22,ink,4)
     box(-281,-166,558,102,'#173249',16)
     for(let j=0;j<9;j++)box(-270+61*j,-151,53,75,grad(-151,75,'#5bb4cf','#bee5df'),5)
     box(-288,-61,572,12,'#ffd95c',1)
     for(const u of [-174,178]){dot(u,-21,31,ink);dot(u,-21,16,'#bbc4c9')}
    })
   })
  }
  if(L==='floor')pathFloor(367,'#ccd6c8','#56516451',142)
  if(L==='mid'){
   for(const x of [-275,262])block(x,0,142,15,406,25,ink)
   block(0,389,128,569,29,141,color('#269b92'),ink)
   sprite(-226,124,()=>{
    box(-23,-357,94,89,'#245685',7,'#ffe9af',4);box(-8,-340,65,49,'#ffffef',10)
    box(-1,-333,51,22,'#326989',3)
    for(const x of [4,43]){dot(x,-300,4,'#25546a');box(x-3,-293,7,9,'white',2)}
   })
   for(let j=0;j<4;j++)block(174,80+j*18,109,186,16,17,color('#db9249'),wood)
   for(let x of [103,233])block(x,0,83,13,75,40,ink)
   block(173,70,75,199,12,77,color('#ea9c45'),wood)
  }
  if(L==='fg')plane(-243,()=>{
   bush(318,926,2.6);bush(-270,976,2)
   for(let i=0;i<5;i++)leaves(282-i*24,21+Q(i)*58,1.51,2.46+Q(i),color('#21465a'))
  })
 }
}
export function room(b,id,L){
 const {g}=b
 const {T,p,W,H,cam,R,Q,night,late,ink,box,oval,dot,line,glow,path,at,grad,plane,ground,point,clip,shadow,block,sprite,poly,color,alpha}=b
 const {tree,leaves,flower}=flora(b),{wood,shadow:dark,pane,lantern,roof,pathFloor,pots}=fittings(b)
 const kitchen=id==='bep',library=id==='sach',school=id==='lop',living=id==='khach'
 const paint=color(kitchen?'#ffe2a4':library?'#9e5140':school?'#f1dca6':'#e8bca0')
 const edge=color(kitchen?'#388987':library?'#612f2e':school?'#4a9d88':'#b87659')
 const Z=580
 const win=(x,y,w,h)=>{
  box(x-12,y-12,w+24,h+24,wood,3,dark,2)
  box(x,y,w,h,grad(y,h,b.top,b.bottom))
  clip(x,y,w,h,()=>{
   dot(x+w*.72,y+h*.27,23,b.sun)
   for(let i=0;i<7;i++){
    const xx=x+60*i-43,hh=74+37*R(i)
    box(xx,y+h-hh,59,hh,color('#6794a4'));roof(xx+26,y+h-hh,67,18)
   }
   tree(x+17,y+h+51,.77)
   for(let i=0;i<9;i++)oval(x+22*i,y+3+41*R(i),31,10,'#fffce764')
  })
  box(x-5,y-5,w+10,h+10,null,1,'#fff0ce',8)
  box(x+w*.5-4,y,8,h,'#fff0ce')
  box(x,y+h*.46,w,7,'#fff0ce');box(x-17,y+h+6,w+34,12,'#fff1cb',3,dark,1.4)
  if(!library)for(const side of [1,-1]){
   const u=x+(side>0?0:w)
   at(u,y-12,side,()=>{
    const fabric=color(living?'#468c81':'#ef9953')
    path([[-8,0],[w*.28,0],[55,h*.44,10,h*.64],[18,h*.88,31+S(T*1.4)*6,h+21],[-28,h+23]],fabric,dark,1.4)
    for(let i=0;i<3;i++)line([[i*14,3],[4+i*6,h*.36,1-i,h*.68],[14+i,h]],'#ffe29c7f',3)
    box(-18,h*.65,39,8,'#fbe68c',3)
   },0,1)
  }
 }
 function books(x,y,n,s=1){
  at(x,y,s,()=>{
   for(let i=0;i<n;i++){
    const w=15,h=35+R(3*i+y)*33
    box(16*i,-h,w,h,color(['#febe59','#38938b','#d65746','#efd6a5','#598abc'][(i+Math.abs(Math.floor(x)))%5]),2,dark,.9)
    box(16*i+2,-h+7,w-4,3,'#fff1c9af',1)
    box(16*i+2,-9,w-4,2,'#ffe9a0bc',1)
   }
  })
 }
 function lamp(x,y,s){
  at(x,y,s,()=>{
   line([[0,0],[0,-240]],dark,6)
   oval(0,0,34,6,dark)
   if(late||night)glow(0,-173,173,'#ffcb61cc')
   path([[-34,-257],[34,-257],[55,-182],[-55,-182]],grad(-244,60,'#ffbc52','#ffe399'),wood,2)
   oval(0,-183,54,7,'#fff0bf',0,wood,1.6)
   dot(0,-179,10,'#fff6ba')
  })
 }
 if(L==='far'){
  box(0,0,W,H,grad(0,H,paint,edge))
  plane(Z,()=>{
   box(-1650,-1400,3300,2090,paint)
   box(-1650,484,3300,205,edge)
   for(let i=-52;i<53;i++)box(i*26,484,2,156,'#52362a1e')
   box(-1620,477,3240,11,wood);box(-1620,592,3240,19,dark)
   if(!library)win(kitchen?33:school?-367:-105,173,kitchen?201:school?158:222,239)
   if(living||library){
    for(const x of library?[-252,-85,82,249]:[-228])at(x,595,1,()=>{
     box(-78,-451,162,450,wood,3,dark,4)
     for(let j=0;j<5;j++){
      box(-66,-434+86*j,140,76,dark)
      books(-61,-359+86*j,8)
      box(-73,-360+86*j,151,8,color('#bf7951'))
     }
    })
   }
   if(kitchen){
    for(let j=0;j<5;j++){
     box(-249+j*48,181,46,141,edge,3,dark,1.7)
     box(-242+j*48,189,32,116,null,2,'#fff5b268',1.5)
     dot(-226+j*48,310,3,'#ffd88e')
    }
    box(-254,322,254,10,wood)
    for(let i=0;i<5;i++)at(-216+i*43,347,.96,()=>{
      box(-3,0,6,52,wood,3)
      oval(0,57,12,18,i%2?ink:'#bb673f')
    },Q(i)*.09)
    box(-490,457,980,147,edge)
    box(-500,436,1000,24,'#ffefcc',3,wood,2)
    for(let i=-6;i<=6;i++){box(i*101-43,466,92,115,null,2,dark,1.6);box(i*101-15,476,34,6,dark,3)}
    for(const x of [-118,-70,-22]){
     box(x,391,35,45,'#e8f5dd',6,wood);box(x-2,387,39,9,wood,3)
     box(x+4,408,27,24,x===-70?'#e56839':'#ddaf64',4)
    }
    line([[101,434],[101,391,128,390,128,407]],ink,7);pots(213,427,.76)
   }
   if(school){
    box(-143,221,402,223,wood,6,dark,3);box(-133,232,381,198,color('#226651'),3)
    box(-135,427,397,10,color('#ca8953'),2);box(-101,419,36,8,'#fff5d4')
    for(let j=0;j<3;j++)box(168+j*18,420,15,6,['#ffd681','#ffaea0','#fff4ec'][j])
    dot(52,142,41,'#ffeccc');oval(52,142,40,40,null,0,dark,5)
    for(let j=0;j<12;j++)dot(52+31*C(j*PI/6),142+31*S(j*PI/6),2,dark)
    line([[35,133],[52,142],[65,122]],ink,4)
   }
  })
 }
 if(L==='midbg'){
  const r=399
  for(const side of [-1,1]){
   const x=r*side
   poly([[x,0,Z],[x,1290,Z],[x,1290,-1050],[x,0,-1050]],tint(paint,side>0?'#5b352e':'#ffedad',.22))
   poly([[x,0,Z],[x,156,Z],[x,156,-1050],[x,0,-1050]],edge)
   poly([[x,0,Z],[x,24,Z],[x,24,-1050],[x,0,-1050]],wood)
   for(let j=0;j<5;j++){
    const z=Z-48-195*j
    poly([[x,260,z],[x,473,z],[x,473,z-157],[x,260,z-157]],wood)
    poly([[x,271,z-10],[x,460,z-10],[x,460,z-147],[x,271,z-147]],color(j%2?'#faba60':'#6faca5'))
    poly([[x,271,z-10],[x,351,z-10],[x,417,z-79],[x,319,z-147],[x,271,z-147]],color('#378270'))
   }
  }
  poly([[-r,840,Z],[r,840,Z],[r,840,-480],[-r,840,-480]],color('#fce2b5'))
 }
 if(L==='floor'){
  g.save();g.beginPath()
  for(const [i,[x,z]] of [[-399,Z],[399,Z],[399,-1050],[-399,-1050]].entries()){
   const q=point(x,0,z);if(i===0)g.moveTo(q.x,q.y);else g.lineTo(q.x,q.y)
  }
  g.closePath();g.clip()
  pathFloor(Z,kitchen?'#f8dcaa':'#da9763','#64332f42',kitchen?85:144)
  if(!night)ground([[-130,500],[247,500],[73,-376],[-464,-376]],'#fff4ab50')
  g.restore()
  if(living){
   const a=point(0,0,-23)
   at(a.x,a.y,a.s,()=>{
    for(let j=0;j<6;j++)oval(0,0,233-14*j,81-5*j,color(['#8e4738','#ffc372','#df623b','#ed7c42','#fbb566','#ec794c'][j]))
   })
  }
 }
 if(L==='mid'){
  if(kitchen){
   shadow(-160,132,127);sprite(-159,134,()=>{
    box(-79,-169,151,167,color('#577b75'),5,dark)
    box(-91,-186,178,23,color('#b56c45'),4,dark)
    box(-62,-142,121,53,edge,3,dark)
    box(-19,-123,38,7,'#ecbc65',2)
    oval(2,-193,62,6,'#472c2a6a')
    for(let i=0;i<7;i++)dot(-31+i*10,-215+12*S(i*3),16,i%2?'#ec6141':'#f59e2b')
    path([[-54,-221],[0,-215,58,-221],[46,-173,-49,-173,-54,-221]],'#fff6d7',dark,2)
   })
   shadow(209,69,68);sprite(209,70,()=>pots(0,0,1.3))
  }
  if(living){
   shadow(-76,183,189)
   sprite(-76,179,()=>{
    for(let x of [-148,148])box(x,-60,15,60,wood,5)
    const c=color('#439287')
    box(-174,-192,344,144,c,38,dark,3)
    for(let x of [-98,-4,90])box(x-45,-177,94,102,color('#6eb1a0'),19,dark,1.6)
    box(-181,-89,364,64,c,13,dark,3)
    box(-174,-105,351,49,color('#75c4a6'),19,dark,2)
    for(let x of [-191,145])box(x,-135,49,99,c,18,dark,2)
    at(-95,-135,1,()=>{box(-32,-34,65,68,color('#efa935'),12,wood,2);path([[-18,-2],[1,-20],[18,-2],[0,16]],'#ffe7ae')},-.23)
   });shadow(171,172,54);sprite(171,169,()=>lamp(0,0,1.33))
  }
  if(school||library){
   for(const x of [-208,222]){
    shadow(x,183,116)
    for(const dx of [-64,64])block(x+dx,0,174,14,111,17,dark)
    block(x,50,171,154,60,46,wood,dark)
    block(x,111,174,180,14,89,color('#d48646'),dark)
    sprite(x,161,()=>{
     if(library)lamp(-30,-127,.67)
     if(x>0)books(15,-125,4,.74)
     else for(let i=0;i<3;i++)box(-55+i*5,-136-10*i,69,11,['#de6747','#fde9a5','#4a97a4'][i],2,dark)
    })
   }
  }
 }
 if(L==='fg')plane(-244,()=>{
   if(school||library||kitchen){
    box(-1570,842,3140,290,grad(842,189,color('#eab474'),color('#ac5e40')),4,dark,2)
    for(let n=0;n<16;n++)oval(Q(n)*486,858+R(n+9)*186,41+R(n)*93,1.1,'#6a392739')
    if(kitchen){pots(-216,904,1.47);box(184,769,101,126,color('#ed8050'),8,dark,3);box(177,753,116,23,wood,7,dark)}
    else{
     for(let j=0;j<3;j++)box(-308+j*3,901-25*j,186,25,['#e06345','#eac664','#459c9b'][j],5,dark,2)
     for(let j=0;j<6;j++)line([[222,872],[206+j*9,760+Q(j)*47]],['#ff6042','#268792','#eb9746'][j%3],8)
     box(184,813,86,102,color('#3c8d8a'),8,dark,2)
    }
   }else{
    pots(-245,918,2.1,true);pots(305,962,2.37)
   }
   if(!school){
    const x=library?153:-132
    line([[x,-170],[x,52]],dark,4)
    if(night||late)glow(x,115,140,'#ffd57594')
    dot(x,119,16,'#fff5b4')
    path([[x-68,113],[x-57,40,x+51,25,x+68,113]],color(kitchen?'#278783':'#ec9b42'),dark,3)
    oval(x,113,68,9,'#ffe8aa',0,dark,2)
   }
 })
}
export function studio(b,id,L){
 const {g,W,H,T,cam,R,Q,night,late,ink,box,oval,dot,line,glow,path,grad,at,plane,ground,sprite,point,shadow,block,color}=b
 const star=id==='sao'
 if(L==='far'){
  box(0,0,W,H,grad(0,H,...(star?night?['#131330','#244572','#5461a8']:['#253e72','#528abc','#ceaecd']:night?['#192c42','#294868','#338492']:late?['#ffdc96','#faab83','#d55c43']:['#e0fbec','#a4dddb','#88c0c9'])))
  if(star)plane(2900,()=>{
   glow(-85,285,308,'#a461f361');glow(126,396,261,'#798eff6e')
   for(let j=0;j<355;j++){let x=Q(j)*950,y=510+Q(j+130)*730;dot(x,y,(.6+1.3*R(j+6))*(1+.29*S(T*2+j)),'#fffbe9')}
  })
 }
 if(L==='midbg')plane(680,()=>{
  if(star){
   for(let j=0;j<4;j++){
    const r=108+j*87,a=T*.17/(j+1)+1.4+j*2.5
    at(0,326,1,()=>{
     oval(0,0,r,r*.36,null,0,'#d9f6ff63',1.2)
     const x=C(a)*r,y=S(a)*r*.36,col=['#f7d18c','#ff936c','#6fdac4','#9283df'][j]
     dot(x,y,12+6*j,col);dot(x-4,y-5,6,'#fff1cd84')
    },-.29)
   }
   glow(0,326,139,'#ff9c4bcc');dot(0,326,49,'#ffdc83')
  }else{
   for(let x=-1200;x<=1200;x+=57)line([[x,600],[x,-900]],'#ffffff44',1)
   for(let y=600;y>=-700;y-=57)line([[-1500,y],[1500,y]],'#ffffff44',1)
   oval(0,292,163,163,null,0,'#fffdf898',2)
   for(let i=0;i<18;i++){const a=i*TAU/18+T*.14;dot(C(a)*168,292+S(a)*168,i%3?2:5,'#ffffffbd')}
  }
 })
 if(L==='floor'){
  const y=point(0,0,710).y
  box(0,y,W,1280,grad(y,514,star?'#1b305a':color('#4d9ca4'),star?'#594999':color('#a6e0db')))
  for(let x=-2000;x<=2000;x+=82)ground([[x,710],[x,-645]],null,'#d8fff959',1.6)
  for(let z=710;z>=-645;z-=82)ground([[-1880,z],[1880,z]],null,'#ffffff51',1.35)
 }
 if(L==='mid'&&!star)for(const x of [-203,213]){
  shadow(x,125,87);block(x,0,120,141,x>0?86:52,136,color('#d8eeed'),ink)
  sprite(x,120,()=>{
   if(x>0)oval(0,-155+8*S(T),50,50,grad(-205,97,'#ffe8a6','#ff9a35'))
  })
  if(x<0)block(x,77+9*S(T),120,79,81,84,'#ee694c',ink)
 }
 if(L==='fg')plane(-240,()=>{
  if(star){oval(281,903,133,127,grad(790,235,'#efbc98','#9464a5'));oval(281,907,194,38,null,-.31,'#ffe9acb8',15)}
  else for(let x of [-245,245])oval(x,959,102,99,null,0,'#e8fffb7d',19)
 })
}
