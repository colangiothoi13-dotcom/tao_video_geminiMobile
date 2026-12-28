import {allMotions,encode,samples,manifest,qa,out} from './video-chung.mjs'
import {handReel,faceReel} from './video-dien.mjs'
import {nine,quick9,face9} from './video-chin.mjs'
import {bgReel} from './video-nen.mjs'
import {actors,groups} from '../lib_ep_v3/khach-moi.mjs'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import assert from 'node:assert/strict'
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir)
const ff=path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
const fp=path.join(root,'.tools/ffbin/node_modules/@ffprobe-installer/win32-x64/ffprobe.exe')
const reels=[nine,quick9,face9,bgReel,handReel,allMotions,faceReel]
const [mode='check',key]=process.argv.slice(2)
const list=reels.filter(a=>!key||key===a.id)
assert(list.length)
function check(r){
  const source=path.join(out,r.file),m=manifest(r)
  const probe=JSON.parse(execFileSync(fp,['-v','error','-show_format','-show_chapters','-show_streams','-of','json',source],{windowsHide:true}))
  const v=probe.streams.find(x=>x.codec_type==='video')
  assert(!probe.streams.some(x=>x.codec_type==='audio'))
  assert.equal(v.nb_frames,m.at(-1).end.toString())
  assert.equal(v.r_frame_rate,'30/1')
  assert.equal(v.width,1280);assert.equal(v.height,800)
  assert.equal(probe.chapters.length,r.pages.length)
  for(const [i,p] of m.entries()){
    const ch=probe.chapters[i]
    assert(Math.abs(p.first/30-Number(ch.start_time))<.002)
    assert(Math.abs(p.end/30-Number(ch.end_time))<.002)
    assert.equal(ch.tags.title,p.name)
  }
  const which=m.map((p,i)=>'eq(n,'+(p.first+(r.pages[i].mid??Math.floor(p.frames/2)))+')').join('+')
  const dest=path.join(qa,r.id+'-mp4-%d.jpg')
  execFileSync(ff,['-v','error','-y','-xerror','-threads','3','-i',source,'-vf',"select='"+which+"',scale=320:200,tile=4x4",'-vsync','vfr','-q:v','2',dest],{windowsHide:true})
  console.log('OK',r.file,v.nb_frames,'frames',probe.chapters.length,'chapters',probe.format.duration,'s')
}
async function index(local=false){
  const {bundle}=await import('./bundle-web.mjs')
  const src=await bundle('ve-o.mjs','Drawing')
  const js=src.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
  const cue=({id,key,group,frames,name,pair,partner})=>({id,key,group,frames,name,pair,partner})
  const selected=local?[nine,quick9,face9]:reels
  const data=selected.map(r=>{
    const markers=manifest(r)
    const rows=r.pages.flatMap((p,i)=>{
      const f=markers[i].first
      if(p.items)return p.items.map(a=>[a.name,f,(a.key?'Biểu cảm':groups[a.group]??'Tương tác')+' · '+actors[a.actor]+(a.pair?' và '+actors[a.partner]:''),a.key?'Mặt':a.i+1,a.actor])
      const sub=r.id==='hand'?p.title.split(' · ')[1]:r.id==='bg'?p.group:r===nine?
        (groups[p.group]??'Tương tác tay')+(p.pair?' · Diễn đôi':''):r===face9?'Cả 9 nhân vật':'8 nhân vật'
      return [[p.name,f,sub,i+1]]
    })
    const cast=r===nine||r===face9||r===quick9?actors:null
    const cues=cast?r.pages.map((p,i)=>({start:markers[i].first,items:p.items?p.items.map(cue):[cue(p)]})):undefined
    return {id:r.id,file:r.file,title:r.title,frames:markers.at(-1).end,rows,cast,cues}
  })
  let template=fs.readFileSync(path.join(dir,'xem-video.html'),'utf8')
  if(local){
    const dest=path.join(root,'Bo-9-nhan-vat')
    fs.mkdirSync(dest,{recursive:true})
    for(const {file} of selected){
      const target=path.join(dest,file),src=path.join(out,file)
      if(!fs.existsSync(target))fs.copyFileSync(src,target,fs.constants.COPYFILE_EXCL)
      if(fs.existsSync(src))assert(fs.readFileSync(target).equals(fs.readFileSync(src)),file+' đã khác bản gốc. Giữ nguyên cả hai bản.')
    }
    template=template.replaceAll('cả 7 video','cả 3 video').replace(/<nav class="archive".*?<\/nav>/,'')
  }
  const html=template.replace('/*REELS*/',()=>JSON.stringify(data)).replace('/*DRAWING*/',()=>js)
  fs.writeFileSync(local?path.join(root,'Bo-9-nhan-vat','Xem-9-nhan-vat.html'):path.join(out,'Xem-thu-vien-nguoi-que.html'),html)
}
if(mode==='index')await index()
else if(mode==='ban-giao')await index(true)
else for(const r of list){
  if(mode==='check')check(r)
  else if(mode==='samples')samples(r)
  else if(mode==='encode')await encode(r)
  else throw Error('Chọn encode, check, samples, index hoặc ban-giao')
}
