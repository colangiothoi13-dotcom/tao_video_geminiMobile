import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createCanvas,loadImage,GlobalFonts} from '@napi-rs/canvas';
import {pencil,cast,prepare} from '../hanh-dong-v3.mjs';
import {shots} from './canh.mjs';

const folder=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(folder);
const font=path.join(root,'tap-18-mo-nap-lo-mut/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf');
GlobalFonts.registerFromPath(font,'Viet');
await prepare(cast.map(c=>path.join(root,'Dan-nguoi-que',c.file+'.png')),loadImage,createCanvas);
const ff=process.env.FFMPEG || path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe');
const fps=30,base='Goc-nghieng-va-can-tay-18-22';
const dest=f=>path.join(folder,f);
const clips=[
  [18,'mo-nap-lo-mut',10.8,21.1,[
    [10.89,'Cô Sáu bước lại,'],[12.09,'chẳng thèm gồng sức.'],[13.34,'Cô chỉ đặt phần nắp sắt'],[14.34,'vào bát nước ấm'],[14.99,'chừng vài giây.'],
    [15.98,'Nhấc lên,'],[16.55,'xoay nhẹ một cái,'],[17.76,'tách!'],[18.38,'Nắp lọ bật ra êm ru'],[19.74,'trước hai cặp mắt tròn xoe.']
  ]],
  [19,'quyen-sach-bi-mat',55.9,61.7,[
    [56.02,'Nghe vậy, Chú Tư'],[57.07,'bật cười rung cả vai.'],[58.55,'Chú cầm cuốn sổ'],[59.48,'lật ngay trang nước dùng'],[60.68,'đặt trước mặt Kính.']
  ]],
  [20,'hang-cho-sieu-thi',16.4,20.7,[
    [16.72,'Còn bác đứng trước Tếu'],[17.9,'lại lôi ra cả xấp'],[18.67,'phiếu giảm giá'],[19.48,'tìm mãi chưa xong!']
  ]],
  [21,'tieng-vang-phong-trong',33.1,35.7666666667,[
    [33.27,'Cả ba bắt đầu trải'],[34.28,'tấm thảm dày xuống sàn,']
  ]],
  [22,'cua-so-xe-buyt',20.4,25.1,[
    [20.84,'Kính bình tĩnh'],[21.4,'đẩy gọng kính,'],[22.29,'chỉ sang hàng cây'],[23.12,'và cột đèn đỏ'],[23.84,'ngay bên kia lề đường.']
  ]]
].map(([ep,slug,start,end,cues])=>({ep,src:path.join(root,'tap-'+ep+'-'+slug,'master_audio.wav'),start,end,cues,frames:Math.round((end-start)*fps)}));
const points={
  18:[11.3,12.1,13.6,15,16.3,16.55,17.1,17.8,18.2,19.05,19.61,20.44],
  19:[56.2,57.1,58.0,58.7,59.1,59.3,59.56,59.68,60,60.2,60.56,61.49],
  20:[16.59,17.5,18.3,18.9,19.4,20.41],
  21:[33.16,33.87,34.2,34.7,35.12,35.61],
  22:[20.47,20.99,21.26,21.79,22.21,22.53,22.77,23.11,23.59,24.99]
};
function draw(canvas,ep,t,caption=true){
  const g=canvas.getContext('2d'),d=pencil(g);
  g.save();g.scale(canvas.width/1080,canvas.height/1920);
  g.lineCap=g.lineJoin='round';
  d.box(0,0,1080,1920,'#fff2d7',0);
  shots[ep](d,t);
  const clip=clips.find(c=>c.ep===ep);
  const line=clip.cues.filter(c=>c[0]<=t).at(-1)?.[1];
  if(caption&&line){
    g.font='68px Viet';g.textAlign='center';g.textBaseline='middle';
    const words=line.split(' '),rows=[''];
    for(const word of words){
      const candidate=(rows.at(-1)+' '+word).trim();
      if(g.measureText(candidate).width>899)rows.push(word);else rows[rows.length-1]=candidate;
    }
    g.strokeStyle='#17131e';g.lineWidth=14;g.fillStyle='#fffefa';
    rows.forEach((r,k)=>{const y=1534+(k-(rows.length-1)*.5)*84;g.strokeText(r,540,y);g.fillText(r,540,y)});
  }
  g.restore();
}
function contact(ep,moments,col,sz=243){
  const h=sz/9*16,board=createCanvas(col*sz,Math.ceil(moments.length/col)*(h+25)),b=board.getContext('2d');
  b.fillStyle='#18303c';b.fillRect(0,0,board.width,board.height);b.font='15px Viet';b.fillStyle='white';
  const c=createCanvas(sz,h);
  moments.forEach((t,i)=>{const x=i%col*sz,y=Math.floor(i/col)*(h+25);draw(c,ep,t);b.drawImage(c,x,y);b.fillText(ep+'  /  '+t.toFixed(2)+' s',x+8,y+h+17)});
  fs.writeFileSync(dest('soi-'+ep+'.jpg'),board.toBuffer('image/jpeg',91));
}
function stamp(f){
  const ms=Math.round(f*1000/fps);
  return '00:'+String(Math.trunc(ms/60000)).padStart(2,'0')+':'+String(Math.trunc(ms/1000)%60).padStart(2,'0')+','+String(ms%1000).padStart(3,'0');
}
async function render(){
  const c=createCanvas(1080,1920);
  const encode=['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','pipe:0'];
  const filters=[];
  for(const [i,clip] of clips.entries()){
    encode.push('-i',clip.src);
    const dt=clip.frames/fps;
    filters.push('['+(i+1)+':a]atrim=start='+clip.start+':duration='+dt+',asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st='+(dt-.035)+':d=0.035[a'+i+']');
  }
  filters.push(clips.map((_,i)=>'[a'+i+']').join('')+'concat=n='+clips.length+':v=0:a=1[out]');
  encode.push('-filter_complex',filters.join(';'),'-map','0:v','-map','[out]','-c:v','libx264','-crf','16','-preset','veryfast','-threads','4','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',dest(base+'.mp4'));
  const proc=spawn(ff,encode,{stdio:['pipe','ignore','inherit']});const done=once(proc,'close');
  let count=0,sub=[];
  for(const clip of clips){
    console.log('Tap',clip.ep,count,clip.frames);
    for(let k=0;k<clip.cues.length;k++){
      const at=sec=>count+Math.ceil((sec-clip.start)*fps-1e-6);
      const [time,words]=clip.cues[k],end=clip.cues[k+1]?at(clip.cues[k+1][0]):count+clip.frames;
      sub.push((sub.length+1)+'\n'+stamp(at(time))+' --> '+stamp(end)+'\n'+words+'\n');
    }
    for(let n=0;n<clip.frames;n++){
      draw(c,clip.ep,clip.start+n/fps);
      if(!proc.stdin.write(Buffer.from(c.data())))await once(proc.stdin,'drain');
      count++;
    }
  }
  proc.stdin.end();
  if((await done)[0])throw Error('FFmpeg render');
  fs.writeFileSync(dest(base+'.srt'),sub.join('\n'));
  console.log(count+' frames');
}
const [command='sheet',...args]=process.argv.slice(2);
if(command==='render')await render();
else if(command==='frame'){
  const c=createCanvas(1080,1920);
  draw(c,+args[0],+args[1],args[2]!=='clean');
  fs.writeFileSync(dest('khung-'+args[0]+'-'+args[1]+'.png'),c.toBuffer('image/png'));
}else for(const ep of (args.length?args.map(Number):clips.map(c=>c.ep)))contact(ep,points[ep],points[ep].length===6?3:ep===22?5:4,ep===22?207:243);
