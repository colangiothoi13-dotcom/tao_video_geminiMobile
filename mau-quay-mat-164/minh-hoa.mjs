import {cast,drawFrame,prepare} from '../lib_ep_v3/quay-mat-164.mjs';
import {createCanvas,loadImage,GlobalFonts} from '@napi-rs/canvas';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
process.chdir(path.dirname(dir));
await prepare(cast.map(a=>'Dan-nguoi-que/'+a.file+'.png'),loadImage,createCanvas);
GlobalFonts.registerFromPath('tap-01-noi-doi-cinema/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf','BeV');
const W=1440,H=960,c=createCanvas(W,H),g=c.getContext('2d');
const ff=spawn('.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',[
 '-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r','30','-i','pipe:0','-an',
 '-vcodec','libx264','-threads','3','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',path.join(dir,'Sau-nguoi-quay-mat.mp4')],{windowsHide:true,stdio:['pipe','ignore','inherit']});
const end=once(ff,'close');
const scenes=[
 ['di','Đi bộ','Nhìn theo đường đi',90,false],
 ['chay','Chạy bộ','Ngoái nhìn một lần rồi chạy tiếp',120,false],
 ['rut','Chạy nước rút','Đổi hướng sang trái',90,true],
 ['thang','Lên cầu thang','Mắt hướng về bậc tiếp theo',90,false],
 ['xoay','Xoay người','Góc mặt đi qua chính diện',90,false]
];
let index=0;
for(const [id,title,note,n,flip] of scenes){
 index++;
 for(let f=0;f<n;f++){
  g.fillStyle='#123d35';g.fillRect(0,0,W,H);g.fillStyle='#ffce5b';g.font='32px BeV';g.fillText('0'+index,30,57);
  g.font='34px BeV';g.fillStyle='white';g.fillText(title,109,57);g.fillStyle='#caeae2';g.textAlign='right';
  g.font='24px BeV';g.fillText(note,W-34,55);g.textAlign='left';
  for(let i=0;i<6;i++){
    const x=20+i%3*470,y=88+Math.floor(i/3)*430;
    g.save();g.beginPath();g.roundRect(x,y,458,415,24);g.clip();
    g.fillStyle=['#f1f6e7','#e4f6f3','#fdf4e5'][i%3];g.fillRect(x,y,458,415);
    g.fillStyle='#234b42';g.font='22px BeV';g.fillText(cast[i].name,x+23,y+40);
    if(id!=='thang'){g.fillStyle='#d6e5d7';g.fillRect(x,y+380,458,35)}
    const z=id==='thang' ? .82 : .80;
    g.translate(x+229-400*z,y+380-z*508);g.scale(z,z);
    const gaze=id==='chay'?[[0,71],[24,71],[43,3],[55,3],[75,71],[119,71]]:'auto';
    drawFrame(g,id,i,f+i*4,{gaze,gazeFrame:f,flip,face:id==='thang'?{down:-26}:undefined});
    g.restore();
  }
  g.fillStyle='#ffce5b';g.fillRect(0,H-5,W*f/(n-1),5);
  if(f===17||f===50)fs.writeFileSync(path.join(dir,id+'-'+f+'.jpg'),c.toBuffer('image/jpeg',93));
  const a=g.getImageData(0,0,W,H).data;
  if(!ff.stdin.write(Buffer.from(a.buffer,a.byteOffset,a.byteLength)))await once(ff.stdin,'drain');
 }
}
ff.stdin.end();
if((await end)[0]!==0)throw Error('Lỗi xuất MP4');
console.log('480 frames, 16s, 30 fps');
