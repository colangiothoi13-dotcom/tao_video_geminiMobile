// Eight original locations. Coordinates inside a facade are relative to its floor.
// Each receives the same trigger, then animates an element specific to that place.
import {mix,tint,frac,smooth,TAU,clamp} from '../xuong-nen/may.mjs'
const cos=Math.cos,sin=Math.sin
export const locations=[
 ['vuon','Nhà kính','morning','Bật tưới phun sương','plant','#248b72'],
 ['ga','Ga trên cao','sunset','Gọi tàu vào ga','case','#b13f35'],
 ['ca','Đường hầm thủy cung','noon','Sục bong bóng','none','#167d94'],
 ['banh','Lò bánh mì','morning','Bật lò nướng bánh','plant','#a24b2b'],
 ['cho','Chợ đèn giấy','night','Thắp đèn các sạp','box','#924867'],
 ['thu','Bưu điện','noon','Chạy băng chuyền','box','#356761'],
 ['rap','Rạp phim sân thượng','night','Chiếu phim lên màn','case','#474584'],
 ['gio','Tiệm đồng hồ','sunset','Khởi động bánh răng','plant','#9b553b']
].map(([id,name,light,effect,prop,accent])=>({id,name,light,effect,prop,accent}))
const wood='#663e3a',iron='#224855',ivory='#fff3cb',lamp='#ffd166'
function foliage(b,x,y,size,col,sw=0){
  const {at,path,line,dot,T}=b
  at(x,y,size,()=>{
    for(let j=-3;j<=3;j++)at(0,0,1,()=>{
      const h=69+24*cos(j*2.4)
      path([[0,0],[-28,-h*.46,-11,-h*.7,0,-h],[23,-h*.57,19,-h*.18,0,0]],tint(col,j%2?'#bddc6f':'#093a40',.18))
      line([[0,0],[1,-h*.69]],'#ecffac4d',2)
    },j*.41+sw*sin(T+j))
    for(let i=0;i<3;i++){dot(-22+i*21,-39-14*(i%2),5,'#ff9977');dot(-22+i*21,-39-14*(i%2),2,ivory)}
  })
}
export function item(b,id,x,z){
  if(id==='none')return
  const {box,oval,at,line,dot,grad,sprite,color,shadow}=b
  shadow(x,z,51)
  sprite(x,z,()=>{
    if(id==='plant'){
      foliage(b,0,-55,1.12,color('#479768'),.02)
      b.path([[-36,-48],[36,-48],[26,-4],[-28,-4]],color('#ce6847'),wood,3)
      box(-42,-61,84,19,color('#f49763'),5,wood,3)
      line([[-24,-35],[-20,-16]],'#ffe6ac99',4)
    }else if(id==='case'){
      box(-14,-119,28,62,null,4,iron,5)
      for(const i of [-23,23])dot(i,-5,6,iron)
      box(-39,-88,78,78,'#bd4942',13,wood,3)
      for(let i=-1;i<=1;i++)box(i*18-3,-77,6,54,'#fa8760',4)
      at(18,-54,1,()=>{box(-11,-8,22,16,ivory,3);dot(0,0,5,'#359ca6')},-.3)
    }else{
      box(-45,-72,90,70,grad(-72,65,'#f6c583','#c37b46'),3,wood,3)
      box(-45,-72,90,14,'#f6b765',3,wood,3)
      box(-8,-71,16,34,'#ffe7a6',1)
      box(-32,-31,27,15,ivory,2)
      for(let j=0;j<5;j++)box(-28+j*4,-28,2,9,wood,0)
    }
  })
}
function city(b){
  const {plane,box,oval,glow,R,top,bottom,sun,fog,color,late,night,cam}=b
  const x=cam.W*.72-cam.travel*.12
  glow(x,163,178,'#fffbcb88');b.dot(x,154,49,sun)
  plane(1400,()=>{
    for(let j=-17;j<=17;j++){
      const w=112+R(j)*45,h=220+R(j+52)*279
      const c=fog(color(j%2?'#70a5bd':'#758baa'),1.2)
      box(j*105,610-h,w,h,c,4)
      box(j*105+7,599-h,34,12,c)
      for(let k=1;k<=4;k++)for(let r=0;r<h/39;r++)
        if(R(r+11*k+37*j)>.36)box(j*105+21*k-6,628-h+r*37,10,17,night?'#ffe19989':'#ede9eb55',2)
    }
  })
}
function aquarium(b,on){
  const {W,H,box,grad,plane,oval,dot,path,R,Q,at,line,T,glow,cam,night}=b
  box(0,-600,W,H+1200,grad(-50,760,night?'#18376c':'#0b859e',night?'#1d668c':'#40d6d8','#135280','#112f55'))
  plane(830,()=>{
    for(let i=-9;i<=9;i++)path([[i*148,-38],[i*148+68,-38],[i*148+178,536],[i*148+56,536]],'#c3faff24')
    for(let i=0;i<26;i++){
      const x=frac(R(i)+T*.022)*2000-1000
      at(x,93+R(30+i)*391+9*sin(T*1.54+i),.34+R(i+80)*.76,()=>{
        const c=i%3===1?'#ffb958':i%3?'#eafff3':'#347698'
        path([[-25,0],[-41,-15],[-38,14]],c)
        oval(0,0,27,13,c)
        oval(-5,-8,10,6,c,-.53)
        dot(17,-3,2,'#143352')
        if(i%3===1){line([[-12,-10],[-12,10]],ivory,4);line([[5,-10],[5,10]],ivory,5)}
      })
    }
  })
  plane(320,()=>{
    for(let j=-3;j<=3;j++){
      oval(j*1180,565,573,538,null,0,'#163655',32)
      oval(j*1180,565,553,519,null,0,'#b6f9e399',6)
      oval(j*1180,565,592,544,null,0,'#75c1c699',4)
    }
    for(let j=-9;j<=9;j++)foliage(b,120*j,677,1.9+R(j+11),'#21788a',.04)
  })
  for(const sign of [-1,1])b.sprite(sign*227,120,()=>{
    box(-31,-40,62,39,'#174960',12)
    box(-24,-45,48,13,'#87cace',3)
    if(on>0){
      glow(0,-47,75,'#a8fffb88')
      for(let j=0;j<46;j++){
        const a=frac(T*.39+R(j))
        if(a<on){
          const x=Q(j+9)*25+12*sin(a*11+j), y=-50-a*575
          oval(x,y,4+R(j+42)*11,4+R(j+42)*11,'#a7eaff3b',0,'#cdffface',1.9)
          dot(x-3,y-3,2.6,'#ffffffe6')
        }
      }
    }
  })
}
function greenhouse(b,on){
  const {plane,box,path,oval,line,grad,sprite,dot,at,R,T,color,glow,alpha}=b
  b.clip(-1500,-1800,b.W+3000,1800+b.point(0,0,380).y,()=>plane(690,()=>{
    for(let i=-14;i<=14;i++){
      oval(i*116,482+95*R(i),165,199+R(i+9)*97,b.fog(color(i%2?'#4eaa77':'#339164'),1.55))
    }
  }))
  sprite(0,369,()=>{
    box(-1800,-1080,3600,1111,grad(-797,746,'#b5eee325','#87d3b987','#50967a95'))
    for(let i=-5;i<=5;i++){
      const x=i*245
      line([[x,-675],[x,0]],'#337871',11)
      line([[x+5,-675],[x+5,0]],'#f2ffcaa7',3)
      path([[x,-668],[x+70,-668],[x+240,-249],[x+240,-100]],'#f4ffff32')
      line([[x,-675],[x*1.65,-1090]],'#397265',11)
    }
    for(let y of [-675,-435,-140]){box(-2100,y,4200,15,'#336759');box(-2100,y,4200,4,'#a7e6c6')}
    for(let j=-6;j<=6;j++){
      const x=j*191,h=60+R(j+2)*143
      line([[x-42,-666],[x-44,-550+h],[x+44,-550+h],[x+38,-666]],'#2a645b',3)
      at(x,-522+h,.86,()=>{
        foliage(b,0,-54,1.1,color('#529143'),.033)
        path([[-59,-51],[59,-51],[48,18,-46,18,-59,-51]],'#c5784e','#734439',3)
        box(-65,-59,130,16,'#ffaf79',7)
        for(let i=0;i<7;i++)oval(-56+sin(i)*8,-40+i*16,10,15,'#248060',.84*sin(i+T))
      })
    }
  })
  sprite(0,192,()=>{
    box(-1250,-119,2500,119,color('#b57749'))
    for(let j=-16;j<=16;j++){
      const x=j*94
      box(x, -97,89,99,color('#e0985e'),3,'#8c5642',2)
      foliage(b,x,-100,1.1+R(j)*.74,color('#327946'),.022)
    }
    box(-1350,-108,2700,12,'#ffd498',2)
    for(const x of [-206,206]){
      line([[x,-102],[x,-232]],iron,11)
      box(x-19,-247,38,17,'#bee6ce',5,iron,3)
      if(on>0){
        for(let i=0;i<45;i++){
          const a=frac(T*1.7+R(i)),u=((i%5)-2)*85
          if(a<on){const X=x+a*u,Y=-245-235*a+365*a*a
            oval(X,Y,2.9,5.4,'#c7fcff',-.56*sin(i))
          }
        }
        glow(x,-266,on*85,'#cbffff7d')
      }
    }
  })
}
function station(b,on,progress){
  const {sprite,box,grad,color,oval,line,path,R,at,shadow,block,T,glow}=b
  for(const z of [480,392])block(0,4,z,3800,15,26,'#374552')
  sprite(0,444,()=>{
    const delta=(1-progress)*(1-progress)*2320
    at(delta,0,1,()=>{
      for(let j=0;j<4;j++){
        const x=-402+j*852
        box(x,-418,842,395,'#243145',69)
        box(x,-437,842,381,grad(-437,387,'#fffce7','#dde8ee','#8498b1'),64,'#39465f',5)
        box(x,-251,842,53,'#ef6946',1)
        for(let k=0;k<5;k++){
          const door=k===1||k===3,px=x+56+k*153
          if(door)box(px-7,-383,140,312,'#b0bcc4',12,'#354763',4)
          box(px,-355,126,136,grad(-364,134,'#294157','#406983'),17)
          path([[px+3,-322],[px+124,-335],[px+124,-307],[px+3,-294]],'#caffff2d')
          if(door)box(px+59,-376,5,294,'#364057',1)
        }
        box(x+320,-409,216,30,'#2e4151',8)
        for(let k=0;k<14;k++)box(x+333+k*14,-403,10,15,k>9?'#8acccf':lamp,1)
        for(const p of [115,724])oval(x+p,-34,44,39,'#27304a')
      }
    })
  })
  sprite(0,217,()=>{
    for(let i=-4;i<=4;i++){
      let x=i*669
      box(x+308,-818,68,845,color('#35485c'),6)
      path([[x+340,-605],[x+109,-770],[x+157,-792],[x+328,-692]],color('#465c62'))
    }
    for(let i=-1700;i<1700;i+=114)box(i,-915,97,173,'#283f54')
    box(-1800,-761,3600,65,'#385b67');box(-1800,-700,3600,8,'#ffbb6b')
    for(let i=-2;i<=2;i++)at(i*671,-690,1,()=>{
      for(const s of [-97,97])box(s,-38,7,106,iron)
      box(-151,44,302,92,'#193853',9,'#cadade',4)
      box(-128,62,54,54,lamp,8)
      path([[-107,74],[-94,74],[-94,104],[-101,104],[-101,81],[-107,84]],iron)
      line([[-48,88],[64,88]],ivory,6)
      line([[44,71],[64,88],[44,105]],ivory,6)
      b.dot(112,90,14,on>.05?'#52efbe':'#f79a54')
    })
  })
}
function bakery(b,on){
  const {sprite,box,oval,dot,path,grad,glow,at,line,R,color}=b
  sprite(0,321,()=>{
    box(-1700,-1430,3400,1470,color('#ffc579'))
    for(let j=-7;j<=7;j++){
      const x=248*j
      box(x,-798,239,771,color('#ffda9b'),12)
      line([[x+21,-782],[x+21,-130]],'#efb678',4)
    }
    for(let x=-1674;x<1700;x+=100){
      box(x,-1380,103,618,x%200===-74||x%200===26?'#ae4539':'#ffe4ae',6)
      oval(x+51,-765,51,28,x%200===-74||x%200===26?'#cc5341':'#ffedb9')
    }
    for(let j=-2;j<=2;j++)at(j*751,0,1,()=>{
      box(-357,-584,714,617,'#8c4633',98,'#76392e',9)
      for(let i=-3;i<=3;i++)for(let r=0;r<=6;r++)box(-47+98*i,-516+78*r,91,71,i%2?'#bf5a3b':'#d56c45',11)
      box(-292,-524,584,438,'#533b3b',35,'#ffb36a',9)
      box(-265,-499,530,376,grad(-501,344,tint('#402c34','#ab391e',on),tint('#765051','#ffb22a',on)),26)
      for(let r=0;r<2;r++){
        const y=-168-r*154
        box(-251,y-2,502,14,'#301f2a',4);box(-241,y-7,483,9,'#ebb065',4)
        for(let i=-2;i<=2;i++){
          const x=96*i,h=26+on*16
          oval(x,y-h,46,h,tint('#ead29c','#f79a37',on),0,'#a04e2c',3)
          for(let k=-1;k<=1;k++)line([[x+k*18-6,y-h],[x+k*18-2,y-h*1.72,x+k*18+9,y-h*1.77]],'#fff2b4',5)
        }
      }
      if(on>0)glow(6,-334,317,'#ff9f354a')
      path([[-252,-482],[-130,-482],[-229,-138],[-252,-138]],'#fff7d51a')
      box(-146,-439,292,26,'#322736',10,'#bf8563',6)
      dot(222,-463,12,on>.2?'#fff38a':'#ae6259')
      oval(0,-640,181,73,'#ffebb3',0,'#995332',8)
      for(let i=0;i<3;i++)at((i-1)*61,-629,.86,()=>{
        box(-25,-6,50,35,'#d79843',7,wood,4)
        oval(0,-17,36,30,'#ffbf55',0,wood,4)
        line([[-16,-29],[-8,-37,1,-35]],'#fff6c3',5)
      },(i-1)*.22)
    })
  })
}
function market(b,on){
  const {sprite,box,oval,dot,path,grad,glow,at,line,R,color,T,night}=b
  for(const side of [-1,1])sprite(side*534,391,()=>{
    for(let j=0;j<3;j++)at(j*side*610,0,1,()=>{
      box(-267,-492,534,492,color('#ca754a'))
      box(-234,-392,468,260,'#53273c')
      for(let i=-2;i<=2;i++){
        const x=i*91,c=(i%2)?'#e24a47':'#ffca7c'
        box(x-44,-432,91,113,c,40)
        path([[x-44,-508],[x+47,-508],[x+47,-365],[x-44,-365]],c)
        for(let k=0;k<4;k++)dot(x-13+R(22*k+i)*50,-170-k*18,k<2?18:15,k%2?'#f98b38':'#a6bf61')
      }
      box(-270,-161,540,146,color('#498c8c'))
      box(-287,-165,574,31,'#ed9c5c',8)
      path([[-324,-487],[-208,-615],[208,-615],[324,-487]],'#344758',wood,3)
      for(let i=-8;i<=8;i++)line([[i*24,-611],[i*37,-496]],'#769195',5)
    })
  })
  for(const z of [563,192])sprite(0,z,()=>{
    const height=z===192?738:579
    for(let n=-2;n<=2;n++)at(934*n,-height,1,()=>{
      line([[-468,-50],[0,119,468,-50]],iron,7)
      for(let j=-3;j<=3;j++){
        const col=['#ffb067','#ec6763','#d95246','#ffaa39','#e95466','#61c5b7','#e7593e'][j+3]
        at(j*129,32-j*j*6.35,.98,()=>{
          line([[0,0],[0,35]],wood,4)
          box(-22,23,44,15,wood,5)
          if(on>0)glow(0,85,117*on,'#ffc650ab')
          oval(0,81,51,53,tint('#683546',col,on*.85+.15),0,wood,3)
          for(const a of [13,30,44])oval(0,81,a,50,null,0,'#61182b57',2)
          box(-21,130,42,14,wood,4)
          box(-6,144,12,28,lamp,3)
          if(on>0)glow(0,83,52*on,'#ffefa2f5')
        },sin(T+j)*.066)
      }
    })
  })
}
function mail(b,on,age){
  const {sprite,box,oval,dot,line,grad,path,at,R,color}=b
  sprite(0,320,()=>{
    box(-1800,-1350,3600,1360,color('#216560'))
    for(let j=-7;j<=7;j++){
      const x=j*195
      for(let k=0;k<5;k++){
        const y=-638+k*98
        box(x-94,y,188,97,'#86563f',9)
        box(x-86,y+6,172,81,'#513334',6)
        if(R(j+7*k)>.19){
          for(let l=0;l<2;l++)at(x,y+49+l*11,.93,()=>{
            box(-66,-32,132,64,l?'#fff2d0':'#eabe88',4,'#ad7251',2)
            path([[-64,-31],[0,6],[64,-31]],null,'#d8a779',2)
            dot(0,5,8,'#ea6852')
          },R(j-4*k+l)*.18-.09)
        }
      }
    }
    box(-1800,-701,3600,30,'#f3ca77',3)
    box(-1800,-936,3600,152,'#2e7679')
    oval(0,-708,114,83,'#efbc6a',0,'#304c4d',6)
    at(0,-703,1,()=>{
      for(let k=0;k<3;k++)line([[-78+k*14,-20+19*k],[-27,-20+19*k]],'#71322d',7)
      box(-29,-36,105,74,ivory,5,wood,4)
      path([[-27,-34],[23,3],[74,-34]],null,wood,5)
    },-.19)
  })
  sprite(0,131,()=>{
    box(-1200,-133,2400,150,'#297476')
    box(-1200,-171,2400,55,'#283645')
    for(let j=-24;j<=24;j++){
      const x=j*51
      dot(x,-144,20,'#9aafaf')
      at(x,-144,1,()=>box(-11,-4,22,8,'#536470',3),age*4)
    }
    for(let j=-7;j<=7;j++){
      const x=frac(age*.082+j/15)*3400-1700
      at(x,-171,1,()=>{
        const h=j%2?96:137
        box(-78,-h,156,h,grad(-h,h,'#ffe09c','#c48950'),5,wood,2)
        box(-13,-h,26,h,'#ad6943')
        box(-61,-h+20,35,29,ivory,2)
        line([[-55,-h+30],[-32,-h+30]],iron,3)
      })
    }
  })
}
function cinema(b,on,age){
  const {sprite,box,oval,dot,path,clip,glow,at,line,R,color,alpha}=b
  sprite(0,293,()=>{
    box(-1720,-172,3440,170,color('#ac807a'))
    box(-1720,-184,3440,20,'#5a5264')
    for(const x of [-344,344])box(x,-650,20,600,'#2d314a')
    box(-427,-777,854,509,'#1e2338',8,'#755445',9)
    box(-411,-760,822,475,'#d3d1cc',3)
    box(-397,-746,794,447,'#5e6778')
    for(let j=-9;j<=9;j++)dot(j*43,-774,6,on>.05?lamp:'#9e785e')
    alpha(on,()=>clip(-397,-746,794,447,()=>{
      box(-402,-750,804,455,b.grad(-750,455,'#302a75','#6c62bb','#ffb680'))
      for(let j=0;j<70;j++)dot(396*b.Q(j),-746+R(j+87)*380,R(j+202)*2.9,'#fff9cb')
      const x=127-47*age
      glow(x,-607,165,'#fff29a6e');dot(x,-607,89,'#ffedb0')
      for(let j=-2;j<=2;j++){
        const m=j*280
        path([[m-246,-262],[m,-512-78*R(j)],[m+236,-262]],'#39477d')
        path([[m-192,-262],[m,-434-78*R(j)],[m+258,-262]],'#22305f')
      }
      at(258-age*87,-632+43*sin(age*1.8),1,()=>{
        oval(0,0,39,45,'#ff785d')
        oval(0,0,18,45,'#ffe4a1')
        box(-11,50,22,15,wood,3)
      })
    }))
  })
  if(on>0)b.alpha(.15*on,()=>path([[0,b.H*.84],[b.W*.8,116],[b.W*.8,454]],'#f7fbd3'))
}
function clocks(b,on,age){
  const {sprite,box,oval,dot,path,grad,at,line,R,color,glow}=b
  sprite(0,289,()=>{
    box(-1700,-1460,3400,1470,color('#5e3a3b'))
    for(let j=-9;j<=9;j++){
      box(j*174,-1224,159,1224,color('#824c39'),7)
      box(j*174+4,-1224,9,1224,'#fbce813a')
    }
    box(-1700,-30,3400,41,color('#563139'),4)
    box(-1700,-36,3400,9,color('#d18d4a'),2)
    function wheel(x,y,r,w,count=16){
      at(x,y,r/100,()=>{
        for(let i=0;i<count;i++)at(0,0,1,()=>box(-11,-111,22,23,'#dc9946',3,wood,2),i*TAU/count)
        oval(0,0,94,94,null,0,'#dea14e',14)
        for(let j=0;j<6;j++)at(0,0,1,()=>box(-7,-94,14,96,'#db9949',4),j*TAU/6)
        dot(0,0,24,'#ffc563');dot(0,0,12,'#613438')
      },age*w)
    }
    for(let j=-2;j<=2;j++)at(j*762,0,1,()=>{
      for(const sign of [-1,1]){
        wheel(sign*235,-363,129,1.23*sign)
        wheel(sign*309,-558,73,-2.46*sign,8)
        wheel(sign*163,-172,71,-2.46*sign,8)
      }
      if(on>0)glow(0,-552,356,'#ffde8366')
      at(0,-490,1,()=>{
        line([[0,0],[0,379]],'#efb04c',12)
        oval(0,378,43,43,'#ffb43b',0,wood,6)
        dot(0,378,28,'#ffdc73')
      },.38*sin(4.3*age))
      oval(0,-619,182,182,grad(-770,310,'#ffda80','#9a5228'),0,wood,7)
      oval(0,-619,158,158,ivory,0,'#b2743f',5)
      at(0,-619,1,()=>{
        for(let k=0;k<60;k++)at(0,0,1,()=>box(-2,-143,5,k%5?8:22,iron,2),k*TAU/60)
        at(0,0,1,()=>line([[0,0],[0,-86]],wood,15),-.87+age*.06)
        at(0,0,1,()=>line([[0,0],[0,-116]],iron,9),.84+age*.72)
        dot(0,0,14,'#df7042')
      })
    })
  })
}
const builders={vuon:greenhouse,ga:station,ca:aquarium,banh:bakery,cho:market,thu:mail,rap:cinema,gio:clocks}
export function setDesign(b,id,power){
  const {g,W,H,box,grad,top,bottom,ground,poly,point,color,cam,night}=b
  const {on,age}=power
  box(-1200,-1200,W+2400,H+2400,grad(0,H*.65,top,bottom))
  if(['ga','cho','rap'].includes(id))city(b)
  if(id==='ca')aquarium(b,on)
  const base={vuon:'#9eb893',ga:'#939cad',ca:'#4985a2',banh:'#dd9362',cho:'#b97e6b',thu:'#d69f69',rap:'#887485',gio:'#b47f62'}[id]
  const c=id==='ca'?base:color(base)
  // A projected floor stays coupled to the camera. Its near edge fills all aspect ratios.
  const foot=point(0,0,315)
  box(-1500,foot.y-13,W+3000,2000,grad(foot.y-10,455,tint(c,'#2d3141',.18),tint(c,'#fff0cf',.3)))
  const plank=['thu','gio','banh'].includes(id)
  for(let z=360;z>=-610;z-=plank?67:151){
    ground([[-1700,z],[1700,z],[1700,z-3],[-1700,z-3]],'#19192c29')
    for(let j=-11;j<=11;j++){
      const x=j*(plank?372:185)+(plank?(z%2?128:0):0)
      ground([[x,z],[x+2,z],[x+2,z-(plank?67:151)],[x,z-(plank?67:151)]],'#37243b28')
    }
  }
  if(id==='ga'){
    ground([[-1500,275],[1500,275],[1500,232],[-1500,232]],'#ffcb5c')
    for(let j=-60;j<=60;j++)ground([[j*31,268],[j*31+12,268],[j*31+12,249],[j*31,249]],'#af713c')
  }
  if(id!=='ca')builders[id](b,id==='banh'?smooth(age/1.7):on,id==='ga'?smooth(age/2.43):age)
}
export function foreground(b,id){
  const {W,H,at,cam,box,oval,line,color,T}=b
  for(const s of [-1,1]){
    const shift=-cam.travel*1.47-cam.angle*350
    at(W/2+s*(W/2+8)+shift,H-4,1,()=>{
      if(['vuon','ca','cho','rap','banh'].includes(id)){
        foliage(b,0,12,1.87,color(id==='ca'?'#114564':'#174b47'),.022)
        if(id==='ca')for(let i=0;i<6;i++)oval(-s*i*24,14,37,48-i*5,i%2?'#293557':'#193a57',.1*i)
      }else{
        const c=id==='ga'?'#2b4257':id==='gio'?'#523036':'#68413c'
        box(-91,-83,182,121,c,8)
        box(-101,-101,202,28,tint(c,'#fff0ce',.19),6)
        box(-39,-210,82,112,c,5)
        if(id==='ga')line([[-5,-204],[-5,-143]],lamp,13)
        else box(-15,-210,30,46,'#ffd2746d',1)
      }
    })
  }
}
