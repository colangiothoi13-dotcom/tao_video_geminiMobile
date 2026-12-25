// Run with node mau-goc-nghieng-tay/chu-tu.mjs to regenerate the angle strip and motion test.
import path from 'node:path'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {once} from 'node:events'
import {spawn} from 'node:child_process'
import {createCanvas,loadImage,GlobalFonts} from '@napi-rs/canvas'
import {pencil,body,solve,cast,prepare} from '../hanh-dong-v3.mjs'
import {faceSide,drawSide,easeIn} from '../lib_ep_v3/goc-nghieng-tay.mjs'

const out=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(out)
const ff=process.env.FFMPEG || path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
GlobalFonts.registerFromPath(path.join(root,'tap-18-mo-nap-lo-mut/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf'),'Viet')
await prepare(cast.map(c=>path.join(root,'Dan-nguoi-que',c.file+'.png')),loadImage,createCanvas)

function portrait(d,x,y,scale,yaw,face,t=0,tilt=0) {
  const p=faceSide(body(4,t*.5),yaw)
  // Keep the shoulders square as he looks from side to side.
  p.profile=0
  p.span=1
  p.farArm=undefined
  p.f=face
  p.tilt=tilt
  p.lean=yaw*.022
  p.A=[-63,-120]
  p.B=[63,-120]
  p.aE=[-98,-175]
  p.bE=[98,-175]
  const j=solve(p)
  d.tr(x,y,0,()=>drawSide(d,p,j),scale)
}

const sheet=createCanvas(1500,420),b=sheet.getContext('2d'),d=pencil(b)
b.lineJoin=b.lineCap='round'
d.box(0,0,1500,420,'#faf7f0',0)
b.font='25px Viet'
b.textAlign='center'
for(const [i,yaw] of [-90,-45,0,45,90].entries()){
  const x=i*296+158
  b.save()
  d.box(x-143,14,286,335,i===2?'#f1e8d7':'#e4eee9',20)
  b.clip()
  portrait(d,x-yaw*.10,592,1.40,yaw,{open:0,smile:70,arch:100})
  b.restore()
  b.fillStyle='#19333b'
  b.fillText(['Nghiêng trái','Chếch trái','Chính diện','Chếch phải','Nghiêng phải'][i],x,394)
}
fs.writeFileSync(path.join(out,'Chu-Tu-5-goc.png'),sheet.toBuffer('image/png'))

const ffargs=['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1080','-r','30','-i','pipe:0',
  '-an','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',
  path.join(out,'Chu-Tu-quay-dau.mp4')]
const proc=spawn(ff,ffargs,{stdio:['pipe','ignore','inherit']})
const done=once(proc,'close')
const canvas=createCanvas(1080,1080),ctx=canvas.getContext('2d'),pen=pencil(ctx)
ctx.lineCap=ctx.lineJoin='round'
const bg=ctx.createLinearGradient(0,0,0,1080)
bg.addColorStop(0,'#fcf5de')
bg.addColorStop(1,'#bee0d6')
for(let frame=0;frame<240;frame++){
  const t=frame/30,s=t%4,dir=t<4?1:-1
  const ramp=(start,end)=>easeIn(s,start,end)
  const yaw=dir*(45*ramp(.25,1.02)+45*ramp(1.83,2.58)-90*ramp(2.95,3.95))
  const look=dir*(60*ramp(.07,.27)-22*ramp(.6,1)+19*ramp(1.76,2.1)-94*ramp(2.8,3.12)+37*ramp(3.47,3.91))
  const laugh=ramp(.77,1.09)-ramp(1.63,1.98)
  const blink=ramp(3.38,3.48)-ramp(3.50,3.62)
  const mouth=(ramp(1.3,1.57)-ramp(1.60,1.94))*44
  const f={look,open:66*(1-laugh)*(1-blink),arch:98*(1-blink),brow:17*dir*look/60+16*laugh,
    smile:43+33*laugh,mouth}
  pen.box(0,0,1080,1080,bg,0)
  portrait(pen,540-yaw*.83,1843+6*Math.sin(Math.PI*t),4.52,yaw,f,t,dir*(2.3*laugh-.02*Math.abs(yaw)))
  if(!proc.stdin.write(Buffer.from(canvas.data())))await once(proc.stdin,'drain')
}
proc.stdin.end()
if((await done)[0])throw Error('FFmpeg failed')
