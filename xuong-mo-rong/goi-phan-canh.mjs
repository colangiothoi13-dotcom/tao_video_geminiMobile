// Reusable studio shots, a searchable casting and action catalog, and an offline check.
import {createCanvas} from '@napi-rs/canvas'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import os from 'node:os'
import {actors,places,actions,expressions,byId,frameCount,clean,render,drawFrame,moves,times} from '../lib_ep_v3/xuong-mo-rong.mjs'
import {groups} from '../lib_ep_v3/khach-moi.mjs'
import {presets} from './mau-phan-canh.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const folder=path.join(root,'Bo-9-nhan-vat')
const resolve=name=>path.join(folder,name)
const read=name=>JSON.parse(fs.readFileSync(resolve(name),'utf8').replace(/^\uFEFF/,''))
const write=(name,data)=>fs.writeFileSync(resolve(name),JSON.stringify(data,null,2)+'\n')
const video='21-phan-canh-9-nhan-vat.mp4'
let total=0
const scenes=presets.map(({config,file,...p})=>{
  const first=total
  total+=p.frames
  return {...p,file:'Canh/'+file,first,last:total-1,preview:config.frame,id:config.id,actor:config.actor,
    partner:byId[config.action]?.pair?config.partner:null,action:config.action,cam:config.cam}
})
const catalog={fps:30,video,frames:total,pathsFrom:'Bo-9-nhan-vat/',actorModule:'../lib_ep_v3/khach-moi.mjs',sceneModule:'../lib_ep_v3/xuong-mo-rong.mjs',
  actors:actors.map((name,id)=>({id,name})),expressions:expressions.map((name,id)=>({id,name})),
  actions:actions.map((a,i)=>({number:i+1,id:a.id,name:a.name,group:groups[a.group],frames:a.frames,pair:!!a.pair,beat:a.beat})),
  interactions:[{id:'press',name:'Bấm nút',frames:180,contact:50},{id:'cup',name:'Nâng cốc',frames:180}],
  places:places.map(({name,id,effect,group})=>({name,id,effect,interactive:group===undefined})),moves,times,scenes}
function publish(){
  fs.mkdirSync(resolve('Canh'),{recursive:true})
  for(const [i,s] of scenes.entries())write(s.file,presets[i].config)
  write('Danh-muc-Anti.json',catalog)
  for(const name of ['Xem-21-boi-canh-2.5D.mp4','Xem-16-dong-tac-can-tay.mp4']){
    const original=path.resolve(root,'..',name)
    if(!fs.existsSync(resolve(name)))fs.copyFileSync(original,resolve(name),fs.constants.COPYFILE_EXCL)
    if(fs.existsSync(original))assert(fs.readFileSync(original).equals(fs.readFileSync(resolve(name))),name)
  }
  sheet()
}
function sheet(){
  const W=7*306+40,H=3*588+134
  const c=createCanvas(W,H),g=c.getContext('2d'),sample=createCanvas(540,960)
  function text(s,x,y,size,color,max=1000){
    g.font='bold '+size+'px "Segoe UI", Arial'
    g.fillStyle=color;g.fillText(s,x,y,max)
  }
  g.fillStyle='#eaf2eb';g.fillRect(0,0,W,H)
  text('HỘI NGƯỜI QUE',32,43,21,'#267259')
  text('21 phân cảnh  ·  9 nhân vật',31,94,40,'#153d36')
  g.textAlign='right'
  text('Chọn số cảnh trong Xưởng diễn để đổi vai, góc nhìn và máy quay.',W-34,85,23,'#366756')
  g.textAlign='left'
  for(const [i,p] of presets.entries()){
    const x=32+(i%7)*306,y=122+Math.floor(i/7)*588
    render(sample.getContext('2d'),p.config,p.config.frame)
    g.fillStyle='#fffefa';g.beginPath();g.roundRect(x,y,282,566,17);g.fill()
    g.save();g.clip();g.drawImage(sample,x,y,282,501);g.restore()
    text(p.number+'   '+p.location,x+11,y+528,19,'#153d36',260)
    text(p.cast.join(' + ')+'  ·  '+p.move,x+11,y+552,16,'#267259',260)
  }
  fs.writeFileSync(resolve('Bang-21-phan-canh.jpg'),c.toBuffer('image/jpeg',94))
}
function check(){
  const data=read('Danh-muc-Anti.json')
  assert.deepEqual(data,JSON.parse(JSON.stringify(catalog)))
  assert.equal(actors.length,9)
  assert.equal(new Set(presets.map(s=>s.config.actor)).size,actors.length)
  assert.deepEqual(new Set(presets.map(s=>s.config.id)),new Set(places.map(s=>s.id)))
  assert.equal(new Set(actions.map(a=>a.id)).size,164)
  assert.equal(expressions.length-1,11)
  const c=createCanvas(270,480),g=c.getContext('2d')
  let motions=0,paired=0,shots=0
  for(let actor=0;actor<actors.length;actor++){
    for(const a of actions){
      const partner=(actor+1)%actors.length
      const pose=drawFrame(null,a.id,actor,Math.floor(a.frames/2),{partner})
      assert.equal(pose.actor.character,actor)
      if(a.pair){assert.equal(pose.partner.character,partner);paired++}
      motions++
    }
  }
  for(const [i,s] of data.scenes.entries()){
    const p=read(s.file)
    assert.deepEqual(p,presets[i].config)
    assert.deepEqual(p,{...clean(p),frame:p.frame})
    assert(p.frame>=0&&p.frame<frameCount(p))
    for(const f of new Set([0,p.frame,Math.floor(s.frames*.5),s.frames-1])){
      const view=render(g,p,f)
      assert.equal(view.length,s.frames)
      if(byId[p.action]){
        assert.equal(view.pose.actor.character,p.actor)
        if(s.partner!==null)assert.equal(view.pose.partner.character,s.partner)
      }else if(view.pose.locked)assert.deepEqual(view.target,view.tip)
      assert(view.hits.some(h=>h.key==='actor'))
      shots++
    }
  }
  const sample=read('Dau-bat-tay-Bap.json')
  const test=render(g,sample,sample.frame).pose
  assert.equal(test.actor.character,8);assert.equal(test.partner.character,7)
  assert.equal(test.id,'battay');assert.equal(test.frame,48)
  console.log('OK',actors.join(' / '),'·',places.length,'nền ·',scenes.length,'cảnh ·',actions.length,'động tác ·',expressions.length-1,'biểu cảm ·',catalog.interactions.length,'tương tác')
  console.log(motions,'lượt kiểm tra khớp, gồm',paired,'lượt có bạn diễn ·',shots,'khung cảnh đã vẽ trong bộ nhớ')
  console.log('Mẫu',actors[test.actor.character],'+',actors[test.partner.character],test.id,sample.id,'F'+test.frame,'·',total,'khung @30fps')
}
async function reel(){
  const file=resolve(video)
  if(fs.existsSync(file))throw Error('Giữ nguyên video có sẵn '+file)
  const exe=path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
  const txt=[';FFMETADATA1','title=Hội Người Que · 21 phân cảnh mẫu']
  for(const s of scenes)txt.push('[CHAPTER]','TIMEBASE=1/30','START='+s.first,'END='+(s.last+1),'title='+s.number+' · '+s.location+' · '+s.title)
  const meta=path.join(os.tmpdir(),'hoi-que-21-canh-'+process.pid+'.ffmeta')
  fs.writeFileSync(meta,txt.join('\n')+'\n')
  const proc=spawn(fs.existsSync(exe)?exe:'ffmpeg',['-v','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','pipe:0','-f','ffmetadata','-i',meta,'-map','0:v:0','-map_metadata','1','-map_chapters','1','-an','-vf','scale=out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','4','-preset','veryfast','-crf','16','-g','60','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',file],{windowsHide:true,stdio:['pipe','ignore','inherit']})
  const end=once(proc,'close')
  const canvas=createCanvas(1080,1920),g=canvas.getContext('2d')
  try{
    for(const s of scenes){
      const p=read(s.file)
      for(let f=0;f<s.frames;f++){
        render(g,p,f)
        if(!proc.stdin.write(canvas.data()))await once(proc.stdin,'drain')
      }
      console.log(s.number,s.title,s.frames)
    }
  }finally{proc.stdin.end()}
  assert.equal((await end)[0],0)
  console.log('OK',file,total)
}
if(process.argv.includes('--prepare'))publish()
check()
if(process.argv.includes('--video'))await reel()
