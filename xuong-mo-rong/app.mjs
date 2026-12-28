import {actors,actions,byId,expressions,drawFrame,ratios,times,places,props,shots,moves,getPlace,defaults,clean,demo,frameCount,render} from '../lib_ep_v3/xuong-mo-rong.mjs'
import {groups} from '../lib_ep_v3/khach-moi.mjs'
import {followShots} from '../lib_ep_v3/xuong-mo-rong.mjs'
import {presets} from './mau-phan-canh.mjs'
import learnPrompt from '../PROMPT-ANTI-HOC-TAI-NGUYEN.txt'
import {Output,BufferTarget,Mp4OutputFormat,CanvasSource,canEncodeVideo} from 'mediabunny'
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)]
const icons={
 save:'M4 3h12l5 5v13H3V3h1Zm3 0v7h9V3M7 21v-7h10v7',folder:'M3 18V5h7l2 3h9v10zM3 19l3-8h16l-3 8z',
 copy:'M8 8h13v13H8zM4 16H3V3h13v1',download:'M12 3v13m-5-5 5 5 5-5M3 15v6h18v-6',
 reset:'M4 10a8 8 0 1 1 2 9M4 4v6h6',eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 expand:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',prev:'M5 5v14M19 5l-10 7 10 7Z',next:'M19 5v14M5 5l10 7-10 7Z',play:'M6 3v18l14-9Z',pause:'M5 4h4v16H5zM15 4h4v16h-4z',
 power:'M12 2v10M6 5a9 9 0 1 0 12 0',drag:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
 image:'M3 3h18v18H3ZM3 17l6-7 4 5 3-3 5 6M18 7a1 1 0 1 0 0 .1',close:'M5 5l14 14M5 19 19 5'}
const icon=id=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[id]+'"/></svg>'
for(const e of all('[data-icon]'))e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon))
const el=$('monitor'),ctx=el.getContext('2d'),board=$('board')
const temp=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const pressed=(e,v)=>e.setAttribute('aria-pressed',String(v))
const put=(id,label)=>$(id).textContent=label
let state=defaults('vuon'),frame=108,playing=false,then=0,drawing,group='new',timer,drag,busy=false
function toast(s){
  clearTimeout(timer);put('notice',s);$('notice').hidden=false
  timer=setTimeout(()=>$('notice').hidden=true,3400)
}
function options(id,map){
  for(const [k,v] of Object.entries(map))$(id).add(new Option(v,k))
}
for(const [k,v] of Object.entries({prop:props,partner:actors,expression:expressions,shot:shots,light:times,cam:moves,ratio:Object.fromEntries(Object.keys(ratios).map(k=>[k,k]))}))options(k,v)
for(const [v,l] of [['auto','Tự nhiên'],['front','Chính diện'],['glance','Ngoảnh nhìn'],...[-90,-60,-30,30,60,90].map(n=>[n,(n<0?'Trái ':'Phải ')+Math.abs(n)+'°'])])$('gaze').add(new Option(l,v))
groups.forEach((name,j)=>{
  const part=document.createElement('optgroup');part.label=name
  for(const a of actions.filter(x=>x.group===j))part.append(new Option(a.name,a.id))
  $('action').append(part)
})
for(const [id,label,min,max,cat] of [
 ['strength','Độ di máy',0,100],['ambient','Hạt sáng',0,100],['size','Cỡ nhân vật',55,130],
 ['x','Vị trí người',-560,560,1],['z','Xa gần người',-155,230,1],['px','Vị trí đồ',-630,630,1],['pz','Xa gần đồ',-140,290,1],['seed','Biến thể',0,999,1]
]){
  $(cat?'coords':'params').insertAdjacentHTML('beforeend','<label class="slider">'+label+'<input type="range" id="'+id+'" data-field min="'+min+'" max="'+max+'"><output id="n-'+id+'"></output></label>')
}
function tile(parent,label,c,style,attr,v){
  const e=document.createElement('button');e.className=style;e.dataset[attr]=v
  const title=document.createElement('span');title.textContent=label;e.append(c,title)
  $(parent).append(e);return e
}
actors.forEach((name,i)=>{
  const c=temp(152,152),g=c.getContext('2d')
  g.fillStyle=['#e8e3d8','#e0edf7','#f7dfeb','#fff0ce','#e0eddf','#f0e8f3','#d5f0e6','#ffe5d4','#ffdfdd'][i];g.fillRect(0,0,152,152)
  g.translate(76,83);const z=i===8?.565:.65;g.scale(z,z);g.translate(-400,-198)
  drawFrame(g,'dung',i,0,{gaze:0,expression:11})
  tile('actors',name,c,'avatar','i',i).onclick=()=>{
    if(state.partner===i)state.partner=state.actor
    state.actor=i;state.visible=true;sync()
  }
})
for(const a of places){
  const c=temp(284,203),base=temp(300,300)
  render(base.getContext('2d'),{...defaults(a.id),visible:false,fg:false,prop:'none',cam:'static'},100)
  c.getContext('2d').drawImage(base,0,12,300,214,0,0,284,203)
  const e=tile('sets',a.name,c,'tile','place',a.id)
  e.dataset.kind=a.group===undefined?'new':'old'
  e.title=a.effect
  e.onclick=()=>{
    const v=defaults(a.id)
    Object.assign(state,{id:a.id,light:v.light,prop:byId[state.action]?.pair?'none':v.prop,px:state.flip?-v.px:v.px,pz:v.pz})
    sync()
  }
}
function makeScenes(){
  if($('sets').querySelector('[data-scene]'))return
  for(const p of presets){
    const c=temp(216,384)
    render(c.getContext('2d'),p.config,p.config.frame)
    const button=tile('sets',p.number+' · '+p.title,c,'tile','scene',p.number)
    const hint=document.createElement('small');hint.textContent=p.cast.join(' + ');button.append(hint)
    button.title=p.location+' · '+p.move+' · '+p.camera
    button.onclick=()=>{
      pause();state=clean(p.config);frame=p.config.frame;sync()
      if(matchMedia('(max-width:960px)').matches){
        mobile(false);$('desk').scrollIntoView({block:'nearest'})
      }
    }
  }
}
function showSets(){
  const scenes=group==='scene'
  $('handoff').hidden=!scenes
  if(scenes)makeScenes()
  for(const e of all('[data-scene]')){
    e.hidden=!scenes
    const p=presets[Number(e.dataset.scene)-1]
    const selected=p.config.id===state.id&&p.config.action===state.action&&p.config.actor===state.actor
    pressed(e,selected)
  }
  if(scenes){
    const s=presets.find(p=>p.config.id===state.id&&p.config.action===state.action&&p.config.actor===state.actor)
    put('tip',s?s.location+' · '+s.note:'Chọn một cảnh để mở cả nhân vật, nền và máy quay.')
  }
  for(const e of all('[data-group]'))pressed(e,e.dataset.group===group)
  for(const e of all('[data-place]')){
    e.hidden=e.dataset.kind!==group
    pressed(e,e.dataset.place===state.id)
  }
}
for(const e of all('[data-group]'))e.onclick=()=>{group=e.dataset.group;showSets()}
function resize(){
  const [w,h]=ratios[state.ratio],s=Math.max(.05,Math.min((board.clientWidth-26)/w,(board.clientHeight-45)/h))
  el.style.width=w*s+'px';el.style.height=h*s+'px';el.style.marginBottom='14px'
}
new ResizeObserver(resize).observe(board)
function draw(){
  const [w,h]=ratios[state.ratio]
  if(el.width!==w/2||el.height!==h/2){el.width=w/2;el.height=h/2;resize()}
  drawing=render(ctx,state,frame)
  const n=drawing.length
  put('phase',state.visible?drawing.stage:'Nền trống')
  put('frame',frame+' / '+(n-1))
  put('time',(frame/30).toFixed(2).replace('.',',')+' s  ·  30 fps')
  $('scrub').max=n-1;$('scrub').value=frame
  const absent=getPlace(state.id).group!==undefined&&state.effect==='auto'&&(!state.visible||state.action!=='press')
  put('status',absent?'Ẩn đèn':drawing.active?'Đang bật':'Đang tắt')
  $('status').classList.toggle('live',drawing.active&&!absent)
  pressed($('toggle'),drawing.active&&!absent)
}
function sync(){
  state=clean(state)
  frame=Math.min(frame,frameCount(state)-1)
  const d=demo(state.action),loc=getPlace(state.id)
  if($('shot').dataset.kind!==String(d)){
    $('shot').replaceChildren();options('shot',d?shots:followShots)
    $('shot').dataset.kind=String(d)
  }
  put('title',loc.name);put('effectName',loc.effect)
  showSets()
  for(const e of all('.avatar'))pressed(e,+e.dataset.i===state.actor)
  for(const e of all('[data-act]'))pressed(e,e.dataset.act===(d?state.action:'action'))
  for(const e of all('[data-pwr]'))pressed(e,e.dataset.pwr===state.effect)
  for(const e of all('[data-field]')){
    if(e.type==='checkbox')e.checked=state[e.id]
    else if(e.id!=='action'||!d)e.value=state[e.id]
    if(e.type==='range')put('n-'+e.id,state[e.id])
  }
  for(const option of $('partner').options)option.disabled=+option.value===state.actor
  $('actLine').hidden=d;$('duo').hidden=!byId[state.action]?.pair
  $('strength').disabled=state.cam==='static'
  pressed($('empty'),!state.visible);draw()
}
function pause(){
  playing=false;$('play').innerHTML=icon('play');$('play').setAttribute('aria-label','Phát')
}
function play(){
  if(playing)return pause()
  playing=true;then=performance.now()-frame*1000/30
  $('play').innerHTML=icon('pause');$('play').setAttribute('aria-label','Tạm dừng')
}
function loop(t){
  if(playing){
    const f=Math.floor((t-then)*.03)%frameCount(state)
    if(f>=0&&f!==frame){frame=f;draw()}
  }
  requestAnimationFrame(loop)
}
function step(n){pause();frame=(n+frameCount(state))%frameCount(state);draw()}
function activate(id){
  pause();state.action=id;state.visible=true;frame=0
  state.x=demo(id)?(state.flip?58:-58):0
  state.effect='auto';state.shot='auto'
  if(!demo(id))state.prop='none'
  sync();play()
}
for(const e of all('[data-act]'))e.onclick=()=>activate(e.dataset.act==='action'?($('action').value||'di'):e.dataset.act)
$('action').value='di'
for(const e of all('[data-field]'))e.oninput=()=>{
  if(e.id==='action')return activate(e.value)
  let v=e.type==='checkbox'?e.checked:e.value
  if(typeof v==='string'&&v!==''&&Number.isFinite(+v))v=+v
  if(e.id==='flip'){state.x*=-1;state.px*=-1}
  state[e.id]=v
  if(e.id==='shot'||e.id==='expression'||e.id==='gaze'||e.id==='partner')state.visible=true
  if(e.id==='shot'&&v==='detail')step(state.action==='press'?54:88)
  sync()
}
for(const e of all('[data-pwr]'))e.onclick=()=>{state.effect=e.dataset.pwr;sync()}
function toggle(){
  state.effect=$('toggle').getAttribute('aria-pressed')==='true'?'off':'on';sync()
}
$('toggle').onclick=toggle
$('empty').onclick=()=>{state.visible=!state.visible;sync()}
$('scrub').oninput=()=>step(+$('scrub').value)
$('play').onclick=play;$('prev').onclick=()=>step(frame-1);$('next').onclick=()=>step(frame+1)
$('reset').onclick=()=>{pause();state=defaults(state.id);frame=108;sync()}
$('focus').onclick=()=>document.body.classList.toggle('full')
function mobile(v){document.body.classList.toggle('library',v);pressed($('mobileSets'),v);pressed($('mobileEditor'),!v)}
$('mobileSets').onclick=()=>mobile(true);$('mobileEditor').onclick=()=>mobile(false)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')document.body.classList.remove('full')
  if(document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('select,textarea,input:not(#scrub)'))return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(frame+(e.key==='ArrowLeft'?-1:1))}
  if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();play()}
})
function locate(e){
  const r=el.getBoundingClientRect()
  const x=(e.clientX-r.left)*drawing.W/r.width,y=(e.clientY-r.top)*drawing.H/r.height
  const hit=[...drawing.hits].reverse().find(a=>Math.abs(a.x-x)<=a.w/2&&Math.abs(a.y-y)<=a.h/2)
  return {x,y,hit}
}
el.onpointerdown=e=>{
  const {x,y,hit}=locate(e)
  if(!hit)return
  if(hit.key==='light'){toggle();return}
  pause();el.setPointerCapture(e.pointerId)
  const a=hit.key==='actor'?['x','z']:['px','pz']
  drag={x,y,a,X:state[a[0]],Z:state[a[1]],zoom:drawing.zoom}
  el.style.cursor='grabbing'
}
el.onpointermove=e=>{
  const {x,y,hit}=locate(e)
  if(!drag){el.style.cursor=hit?hit.key==='light'?'pointer':'grab':'default';return}
  const {a,X,Z,zoom}=drag,k=(1+Z/920)/zoom
  state[a[0]]=X+(x-drag.x)*k;state[a[1]]=Z-(y-drag.y)*2.9*k
  sync()
}
el.onlostpointercapture=el.onpointercancel=()=>{drag=null;el.style.cursor='default'}
function download(blob,name){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob);link.download=name;link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
const fileName=(p=state)=>'hoi-que-'+p.id+'-'+p.action
$('save').onclick=()=>download(new Blob([JSON.stringify({...state,frame},null,2)],{type:'application/json'}),fileName()+'.json')
$('load').onclick=()=>$('file').click()
$('file').onchange=async e=>{
  try{
    const file=e.target.files[0]
    if(!file)return
    if(file.size>50000)throw Error()
    const a=JSON.parse(await file.text())
    if(a.version!==1||!places.some(x=>x.id===a.id)||!(demo(a.action)||Object.hasOwn(byId,a.action)))throw Error()
    pause();state=clean(a);frame=Number.isInteger(a.frame)?Math.max(0,a.frame):0
    group=getPlace(state.id).group===undefined?'new':'old';sync();toast('Đã mở cảnh '+getPlace(state.id).name)
  }catch{toast('Hãy chọn JSON được lưu từ Xưởng diễn.')}
  finally{e.target.value=''}
}
async function copyForAnti(msg,label){
  try{await navigator.clipboard.writeText(msg);toast(label+' Dán vào Anti bằng Ctrl + V.')}
  catch{$('instructions').value=msg;$('prompt').showModal();$('instructions').select()}
}
$('learn').onclick=()=>copyForAnti(learnPrompt,'Đã chép prompt học bộ mẫu.')
$('copy').onclick=()=>copyForAnti([
  'Dùng cấu hình này khi tôi giao dựng cảnh trong dự án Hội Người Que. Đọc PROMPT-XUONG-DIEN.md. Dùng render(g, cauHinh, f) trong lib_ep_v3/xuong-mo-rong.mjs ở 30 fps. Giữ đúng nhân vật, vị trí, góc mặt, ánh sáng và trạng thái tương tác. Giữ nguyên tài sản và các tập cũ.',
  'Khung xem hiện tại là F'+frame+'. Dữ liệu cảnh dưới đây là JSON. Khi làm tập hoàn chỉnh vẫn theo quy định của dự án về thoại, âm thanh, phụ đề và kiểm tra.',
  JSON.stringify({...state,frame})].join('\n'),'Đã chép cấu hình cảnh.')
$('export').onclick=()=>{
  if(busy)return
  pause()
  const [w,h]=ratios[state.ratio]
  put('format',w+' × '+h+' px  ·  '+frameCount(state)+' khung  ·  '+getPlace(state.id).name)
  put('error','');$('dialog').showModal()
}
$('png').onclick=()=>{
  const p={...state},f=frame,c=temp(...ratios[p.ratio])
  render(c.getContext('2d'),p,f)
  c.toBlob(blob=>{if(blob)download(blob,fileName(p)+'-F'+f+'.png')})
  $('dialog').close()
}
let cancelled=false
$('dialog').addEventListener('close',()=>cancelled=true)
$('mp4').onclick=async()=>{
  if(busy)return
  cancelled=false;busy=true
  const p={...state},[width,height]=ratios[p.ratio],c=temp(width,height),g=c.getContext('2d')
  const bar=$('progress'),bitrate=8500000
  bar.hidden=false;bar.value=0;put('error','');$('mp4').disabled=$('png').disabled=true
  let out
  try{
    if(!await canEncodeVideo('avc',{width,height,bitrate}))throw Error('Máy chưa hỗ trợ H.264. Hãy lưu JSON rồi dùng lệnh Node trong PROMPT-XUONG-DIEN.md.')
    const target=new BufferTarget()
    out=new Output({format:new Mp4OutputFormat({fastStart:'in-memory'}),target})
    const source=new CanvasSource(c,{codec:'avc',bitrate,keyFrameInterval:2})
    out.addVideoTrack(source,{frameRate:30});await out.start()
    const n=frameCount(p)
    for(let f=0;f<n;f++){
      if(cancelled)throw Error('Đã hủy xuất.')
      render(g,p,f);await source.add(f/30,1/30)
      if(f%5===0){bar.value=(f+1)/n;await new Promise(r=>setTimeout(r,0))}
    }
    await out.finalize()
    if(!cancelled){download(new Blob([target.buffer],{type:'video/mp4'}),fileName(p)+'.mp4');$('dialog').close()}
  }catch(e){
    if(out?.state==='started')await out.cancel().catch(()=>{})
    put('error',e.message)
  }finally{busy=false;bar.hidden=true;$('mp4').disabled=$('png').disabled=false}
}
pause();mobile(false);sync()
if(location.hash==='#canh-mau'){
  group='scene';showSets();if(matchMedia('(max-width:960px)').matches)mobile(true)
}
requestAnimationFrame(loop)
