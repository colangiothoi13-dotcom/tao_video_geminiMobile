// node xuong-nen/xuat.mjs path/to/cau-hinh.json /path/to/nen.mp4
// node xuong-nen/xuat.mjs sen /path/to/nen.png 2.3
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {createCanvas} from '@napi-rs/canvas'
import {sets,recipe,preset,ratios,render} from '../lib_ep_v3/xuong-nen.mjs'
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const ff=process.env.FFMPEG||path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
const [src,out,time='0']=process.argv.slice(2)
const demo=src==='mau'
if(!src||!out||!/[.](mp4|png)$/i.test(out))throw Error('Cần mã nền hoặc JSON, tiếp theo là tên tệp đích .mp4 hoặc .png')
if(fs.existsSync(out))throw Error('Tên tệp đã có, hãy chọn tên mới.')
function read(value){
 if(sets.some(s=>s.id===value))return preset(value)
 const cfg=JSON.parse(fs.readFileSync(value,'utf8'))
 if(cfg?.v!==1||!sets.some(s=>s.id===cfg.id))throw Error('Tệp cấu hình không hợp lệ.')
 return recipe(cfg)
}
const playlist=demo?['sen','pho','lang','bien','doi','rung','tram','bep','lop','khach','sach','studio','sao','split','wipe'].map((id,i)=>({...preset(id),duration:i===14?3:2})): [read(src)]
const [w,h]=ratios[playlist[0].ratio]
const canvas=createCanvas(w,h),ctx=canvas.getContext('2d')
if(out.toLowerCase().endsWith('.png')){
 if(!Number.isFinite(Number(time)))throw Error('Mốc thời gian tính bằng giây.')
 render(ctx,playlist[0],Number(time),{createCanvas})
 fs.writeFileSync(out,canvas.toBuffer('image/png'),{flag:'wx'})
}else{
 const proc=spawn(ff,['-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r','30','-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-threads','4','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit'],windowsHide:true})
 const done=once(proc,'close')
 let count=0
 for(const cfg of playlist){
  console.log(cfg.id, count, cfg.duration*30)
  for(let i=0;i<cfg.duration*30;i++){
   render(ctx,cfg,i/30,{createCanvas})
   if(!proc.stdin.write(Buffer.from(canvas.data())))await once(proc.stdin,'drain')
   count++
  }
 }
 proc.stdin.end()
 if((await done)[0])throw Error('Lỗi FFmpeg')
 console.log('OK',count)
}
