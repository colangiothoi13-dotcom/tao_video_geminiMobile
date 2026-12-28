// node xuong-mo-rong/xuat.mjs canh-da-luu.json thu.mp4
// node xuong-mo-rong/xuat.mjs --demo xuong-mo-rong/Hai-khach-moi.mp4
import {createCanvas} from '@napi-rs/canvas'
import {readFileSync,existsSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {render,defaults,clean,frameCount,ratios,places,demo,byId} from '../lib_ep_v3/xuong-mo-rong.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const [input,output]=process.argv.slice(2)
if(!input||!output||!output.toLowerCase().endsWith('.mp4'))throw Error('Chọn JSON hoặc --demo, sau đó đặt tên tệp .mp4')
if(existsSync(output))throw Error('Tệp đã tồn tại. Chọn tên mới để giữ nguyên bản trước.')
const isDemo=input==='--demo'
const jobs=isDemo?[
  {...defaults('vuon'),actor:6,action:'press'},
  {...defaults('ca'),actor:7,action:'cup',cam:'dolly',partner:6},
  {...defaults('cho'),actor:6,partner:7,action:'battay',x:0,prop:'none',cam:'static',shot:'wide'}
]:[JSON.parse(readFileSync(input,'utf8').replace(/^\uFEFF/,''))]
if(!isDemo&&(!places.some(s=>s.id===jobs[0].id)||jobs[0].version!==1||!(demo(jobs[0].action)||Object.hasOwn(byId,jobs[0].action))))throw Error('Dùng JSON được lưu từ Xưởng diễn')
const [w,h]=isDemo?[720,1280]:ratios[clean(jobs[0]).ratio]
const win=path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
const bin=existsSync(win)?win:'ffmpeg'
const pipe=spawn(bin,['-v','error','-n','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r','30','-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',output],{windowsHide:true,stdio:['pipe','inherit','inherit']})
const done=once(pipe,'close')
const c=createCanvas(w,h),g=c.getContext('2d')
let total=0
try{
  for(const job of jobs){
    const p=clean(job)
    for(let f=0;f<frameCount(p);f++){
      if(isDemo&&p.action==='battay')p.shot=f>=29&&f<62?'armB':'wide'
      render(g,p,f)
      if(!pipe.stdin.write(c.data()))await once(pipe.stdin,'drain')
      total++
    }
  }
}finally{pipe.stdin.end()}
const [code]=await done
if(code!==0)throw Error('FFmpeg trả mã '+code)
console.log(output,w,h,total+' khung',total/30+' giây')
