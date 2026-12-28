import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {createCanvas} from '@napi-rs/canvas'
import {sets,preset,render} from '../lib_ep_v3/xuong-nen.mjs'
const require=createRequire(import.meta.url)
const {zipSync,unzipSync,strToU8}=require(require.resolve('fflate',{paths:[path.resolve('xuong-nen'),path.resolve('../MoStudio')]}))
const c=createCanvas(1080,1920),g=c.getContext('2d')
const files={}
const notes=['Xưởng nền 2.5D • Hội Người Que','', 'Mở Xuong-nen-2.5D.html bằng Edge. Chọn Mở để nạp một tệp trong thư mục JSON sau khi giải nén. Thư mục PNG chứa nền dọc 1080 × 1920. Hai mẫu chuyển cảnh có trong JSON.','']
for(const [idx,s] of sets.entries()){
 const config=preset(s.id)
 const name=String(idx+1).padStart(2,'0')+'-'+s.id
 notes.push(name+'  '+s.name)
 files['JSON/'+name+'.json']=strToU8(JSON.stringify(config,null,2))
 if(s.group===4)continue
 const t=s.cam==='rack'?4.72:s.id==='tram'?5.36:3.3
 render(g,config,t,{createCanvas})
 files['PNG/'+name+'.png']=new Uint8Array(c.toBuffer('image/png'))
}
files['Danh-muc.txt']=strToU8(notes.join('\r\n'))
files['Xuong-nen-2.5D.html']=new Uint8Array(fs.readFileSync('Xuong-nen-2.5D.html'))
const zip=zipSync(files,{level:0})
const check=unzipSync(zip)
for(const [k,v] of Object.entries(check)){
 if(k.endsWith('.png')){
  const b=Buffer.from(v)
  if(b.readUInt32BE(16)!==1080||b.readUInt32BE(20)!==1920)throw Error(k)
 }
 if(k.endsWith('.json'))JSON.parse(Buffer.from(v).toString())
}
fs.writeFileSync('xuong-nen/Bo-13-nen-PNG.zip',zip)
console.log(Object.keys(check).length+' files, '+zip.length+' bytes')
