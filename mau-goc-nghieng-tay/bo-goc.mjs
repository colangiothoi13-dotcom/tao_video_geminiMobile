import {createCanvas,loadImage,GlobalFonts} from '@napi-rs/canvas';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import {body,cast,person,solve,pencil,prepare} from '../hanh-dong-v3.mjs';
import {faceSide,drawSide} from '../lib_ep_v3/goc-nghieng-tay.mjs';

const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir);
GlobalFonts.registerFromPath(path.join(root,'tap-18-mo-nap-lo-mut/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf'),'Viet');
await prepare(cast.map(c=>path.join(root,'Dan-nguoi-que',c.file+'.png')),loadImage,createCanvas);
const c=createCanvas(1540,1990),g=c.getContext('2d'),d=pencil(g);
g.lineJoin=g.lineCap='round';
function label(txt,x,y,size,col='#1e2939',align='center'){
  g.font=size+'px Viet';g.textAlign=align;g.textBaseline='middle';g.fillStyle=col;g.fillText(txt,x,y);
}
d.box(0,0,c.width,c.height,'#faf7f0',0);
label('HỘI NGƯỜI QUE',47,53,26,'#287967','left');
label('Góc nhìn nhân vật',46,126,64,'#142936','left');
label('Trái  /  Phải theo hướng trên màn hình',1485,137,26,'#415f66','right');
const angles=[-90,-45,0,45,90];
angles.forEach((q,k)=>label(['Nghiêng trái','Chếch trái','Chính diện','Chếch phải','Nghiêng phải'][k],342+k*262,218,27));
for(let i=0;i<6;i++){
  const y=258+i*279;
  d.box(36,y,1468,268,i%2?'#f0eae0':'#e4eee9',30);
  label(cast[i].name,116,y+137,32);
  angles.forEach((q,k)=>{
    const x=342+k*262;
    g.save();g.beginPath();g.rect(x-130,y,260,268);g.clip();
    d.tr(x,y+435,0,()=>{
      const p=body(i,0);
      p.f={open:i===4?0:i===5?48:64,look:Math.sign(q)*44,smile:i===1?3:67,mouth:i===0?48:i===3?52:0,teeth:i===0?100:0,skew:i===2?48:0,arch:i===4?98:0};
      if(q===0){person(d,p,solve(p));}
      else{
        faceSide(p,q);p.tilt=0;
        p.A=[q>0?15:-43,-117];p.B=[q>0?43:-15,-117];
        if(q>0)p.aE=[-22,-161];else p.bE=[22,-161];
        drawSide(d,p);
      }
    },.96);
    g.restore();
  })
}
fs.writeFileSync(path.join(dir,'goc-nhin-6-nhan-vat.png'),c.toBuffer('image/png'));
