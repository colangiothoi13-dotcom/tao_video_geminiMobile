import {groups,sets,layers,cameras,times,ratios,find,clamp,preset,recipe,render,dimensions,cameraState} from '../lib_ep_v3/xuong-nen.mjs'
import {cast,pencil,body,solve} from '../hanh-dong-v3.mjs'
import {drawSide,faceSide,angledHead} from '../lib_ep_v3/goc-nghieng-tay.mjs'
import {zipSync,strToU8} from 'fflate'
import {Output,BufferTarget,Mp4OutputFormat,CanvasSource,canEncodeVideo} from 'mediabunny'

const $=id=>document.getElementById(id),all=q=>Array.from(document.querySelectorAll(q))
const icons={
 undo:'M9 4 3 10l6 6M4 10h10a6 6 0 0 1 0 12',redo:'M15 4l6 6-6 6m5-6H10a6 6 0 0 0 0 12',
 folder:'M3 18V5h7l2 3h9v10zM3 19l3-8h16l-3 8z',code:'m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 export:'M12 2v13m-5-5 5 5 5-5M3 14v6h18v-6',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 6 5 5',
 random:'M3 6h3c5 0 7 12 12 12h3l-3-3m0 6 3-3M3 18h3c2 0 3-2 4-3.5M14 9c1-1.7 2.2-3 4-3h3l-3-3m0 6 3-3',
 safe:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 8h10v8H7z',
 big:'M9 3H3v6m0-6 6 6m6-6h6v6m0-6-6 6M3 15v6h6m-6 0 6-6m6 6h6v-6m0 6-6-6',
 repeat:'m16 2 4 4-4 4M20 6H7a4 4 0 0 0-4 4v2m5 10-4-4 4-4m-4 4h13a4 4 0 0 0 4-4v-2',
 first:'M5 5v14M19 5l-10 7 10 7Z',last:'M19 5v14M5 5l10 7-10 7Z',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',play:'M6 3v18l14-9Z',pause:'M5 4h4v16H5zM15 4h4v16h-4z',
 reset:'M3 4v6h6M4 9a9 9 0 1 1 1 9',swap:'M2 7h19l-4-4M22 17H3l4 4',
 move:'M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4m12-8 4 4-4 4',
 hide:'m3 3 18 18M5 6.5 2 12q8 11 15 6M9 5q7-2 13 7l-3 4M9 10a3 3 0 0 0 5 5',
 eye:'M1 12q11-15 22 0Q12 27 1 12zm14 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 close:'M5 5l14 14M5 19 19 5',copy:'M8 8h13v13H8zM4 16H3V3h13v1',
 save:'M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4',check:'m4 12 5 5L20 6',
 layer:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5'
}
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
for(const el of all('[data-icon]')){
 el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon))
 if(el.title)el.setAttribute('aria-label',el.title)
}
function options(el,obj){for(const [v,s] of Object.entries(obj))el.add(new Option(s,v))}
options($('group'),groups)
options($('camera'),cameras)
options($('ratio'),{'9:16':'9:16','16:9':'16:9','1:1':'1:1'})
for(const key of ['first','second'])options($(key),Object.fromEntries(sets.filter(s=>s.group!==4).map(s=>[s.id,s.name])))
const cnv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const screen=$('screen'),ctx=screen.getContext('2d'),keySave='hoi-xuong-nen-v1'
let p=preset('sen'),frame=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,loop=true
let dirty=true,drag=null,tab='cam',active='fg',last=0,rest=0,shown=sets
let history=[],future=[],sliding=false,toastID,loading=false
try{const data=localStorage.getItem(keySave);if(data)p=recipe(JSON.parse(data))}catch{}
const press=(el,v)=>el.setAttribute('aria-pressed',String(v))
const msg=txt=>{clearTimeout(toastID);$('toast').hidden=false;$('toast').textContent=txt;toastID=setTimeout(()=>$('toast').hidden=true,2500)}
function store(){
 try{localStorage.setItem(keySave,JSON.stringify(p));$('autosave').textContent='Đã lưu trên máy'}catch{$('autosave').textContent='Dùng JSON để lưu'}
}
function snapshot(){
 history.push(structuredClone(p));if(history.length>80)history.shift()
 future=[]
}
function stepHistory(back){
 const a=back?history:future,b=back?future:history
 if(!a.length)return
 b.push(structuredClone(p));p=a.pop()
 frame=Math.min(frame,max());sync();store()
}
$('undo').onclick=()=>stepHistory(true)
$('redo').onclick=()=>stepHistory(false)
function change(fn){
 snapshot();fn();p=recipe(p);sync();store()
}
const max=()=>30*p.duration-1
const meters=[]
function slider(parent,k,label,min,max,unit='',layer=false){
 const element=document.createElement('div')
 element.className='slider'
 element.innerHTML='<div class="row"><span>'+label+'</span><output></output></div>'
 const input=document.createElement('input')
 input.type='range';input.min=min;input.max=max;input.id='slider-'+k
 input.setAttribute('aria-label',label)
 element.append(input);$(parent).append(element)
 input.oninput=()=>{
  if(!sliding){snapshot();sliding=true}
  if(layer){p.layers[active]={...p.layers[active],[k]:+input.value}}
  else p[k]=+input.value
  updateMeters();dirty=true
 }
 input.onchange=input.onblur=()=>{if(sliding){sliding=false;store();updateMeters()}}
 meters.push({k,unit,layer,input,out:element.querySelector('output')})
}
slider('fraction','split','Đường chia',10,90,'%')
slider('power','strength','Biên độ',0,100,'%')
slider('lens','zoom','Thu phóng',82,150,'%')
slider('lens','horizon','Đường chân trời',28,67,'%')
slider('lens','depth','Chiều sâu',35,135,'%')
slider('atmos','haze','Sương xa',0,100,'%')
slider('atmos','ambient','Gió và hạt sáng',0,100,'%')
slider('moveLayer','x','Dịch ngang',-450,450,'',true)
slider('moveLayer','y','Dịch dọc',-350,350,'',true)
slider('moveLayer','z','Độ xa theo trục Z',-145,360,'',true)
slider('moveLayer','scale','Kích thước',60,180,'%',true)
slider('moves','yaw','Góc mặt',-90,90,'°')
slider('moves','ax','Trái / phải',-350,350)
slider('moves','az','Gần / xa',-155,290)
slider('moves','size','Kích thước',45,145,'%')
function track(input){input.style.setProperty('--a',((input.value-input.min)/(input.max-input.min)*100)+'%')}
function updateMeters(){
 for(const {k,layer,input,out,unit} of meters){
  input.value=layer?p.layers[active]?.[k]??(k==='scale'?100:0):p[k]
  out.textContent=input.value+unit;track(input)
 }
 $('undo').disabled=!history.length;$('redo').disabled=!future.length
}
for(const [id,prop] of Object.entries({ratio:'ratio',camera:'cam',first:'first',second:'second'})){
 $(id).onchange=()=>change(()=>{p[prop]=$(id).value})
}
$('duration').onchange=()=>change(()=>{p.duration=Math.round(clamp(+$('duration').value,1,60));frame=Math.min(frame,max())})
$('reset').onclick=()=>change(()=>{p={...preset(p.id),ratio:p.ratio};frame=0})
$('reverse').onclick=()=>change(()=>p.reverse=!p.reverse)
$('center').onclick=()=>change(()=>{p.pan=0;p.tilt=0;p.zoom=100;p.horizon=44})
$('change').onclick=()=>change(()=>p.seed=(p.seed+11)%1000)
const skies=['#78cdd6,#fcdeae','#3096ed,#bce6f9','#8f7cb1,#ff9b55','#111333,#49609d']
for(const [i,[key,name]] of Object.entries(times).entries()){
 const el=document.createElement('button');el.dataset.sun=key
 el.innerHTML='<b style="background:linear-gradient('+skies[i]+')"></b>'+name
 el.onclick=()=>change(()=>p.light=key)
 $('times').append(el)
}
for(const [key,name] of Object.entries(layers).reverse()){
 const item=document.createElement('div');item.className='layer'
 const a=document.createElement('button');a.innerHTML=icon('layer')+name;a.dataset.l=key
 const vis=document.createElement('button');vis.title='Ẩn hoặc hiện '+name;vis.setAttribute('aria-label',vis.title)
 a.onclick=()=>{active=key;sync()}
 vis.onclick=()=>change(()=>{const l=p.layers[key]||{};p.layers[key]={...l,show:l.show===false}})
 item.append(a,vis);$('layerList').append(item)
}
$('reLayer').onclick=()=>change(()=>delete p.layers[active])
for(let i=0;i<6;i++){
 const b=document.createElement('button');b.className='actor';b.dataset.i=i
 const c=cnv(168,164),g=c.getContext('2d')
 angledHead(pencil(g),i,84,92,i%2?39:-38,0,{smile:62,open:i===4?0:67},.73)
 b.append(c,cast[i].name);b.onclick=()=>change(()=>{p.actor=i;if(p.layers.mid)p.layers.mid.show=true})
 $('actors').append(b)
}
$('clearCast').onclick=()=>change(()=>p.actor=-1)
const thumbs=new Map()
function choose(id){
 change(()=>{p={...preset(id),ratio:p.ratio,duration:p.duration,actor:p.actor,yaw:p.yaw,size:p.size};frame=0})
}
function library(){
 const norm=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d')
 const q=norm($('q').value.trim()),group=+$('group').value
 shown=sets.filter(s=>(group<0||s.group===group)&&norm(s.name+' '+s.description+' '+groups[s.group]).includes(q))
 $('tiles').replaceChildren()
 for(const s of shown){
  if(!thumbs.has(s.id)){
   const el=document.createElement('button');el.className='tile';el.dataset.id=s.id;el.title=s.description
   const c=cnv(272,213)
   const v=preset(s.id)
   render(c.getContext('2d'),v,s.id==='wipe'?2.86:3.85)
   el.append(c);el.insertAdjacentHTML('beforeend','<i>'+icon('check')+'</i><span>'+s.name+'</span>')
   el.onclick=()=>choose(s.id);thumbs.set(s.id,el)
  }
  $('tiles').append(thumbs.get(s.id))
 }
 $('total').textContent=shown.length+' mẫu'
 if(!shown.length){const empty=document.createElement('p');empty.style.gridColumn='1/-1';empty.textContent='Chưa tìm thấy nền. Thử từ khóa khác hoặc chọn tất cả bối cảnh.';$('tiles').append(empty)}
 $('random').disabled=shown.length===0
 highlight()
}
function highlight(){for(const [id,el] of thumbs)press(el,p.id===id)}
$('q').oninput=$('group').onchange=library
$('random').onclick=()=>{
 const arr=shown.filter(s=>s.id!==p.id)
 if(arr.length)choose(arr[Math.floor(Math.random()*arr.length)].id)
 else $('change').click()
}
function sync(){
 $('title').textContent=find(p.id).name
 $('ratio').value=p.ratio;$('camera').value=p.cam
 $('duration').value=p.duration
 $('trans').hidden=find(p.id).group!==4
 $('first').value=p.first;$('second').value=p.second
 const split=p.id==='split'
 $('afrom').textContent=split?'Trái':'Từ';$('bto').textContent=split?'Phải':'Đến'
 $('fraction').hidden=!split
 $('power').hidden=p.cam==='static'
 $('reverse').disabled=p.cam==='static'&&p.id!=='wipe'
 press($('reverse'),p.reverse)
 for(const b of all('[data-sun]'))press(b,p.light===b.dataset.sun)
 for(const b of all('[data-tab]')){press(b,b.dataset.tab===tab);$(b.dataset.tab).hidden=b.dataset.tab!==tab}
 for(const b of all('[data-l]')){
  const visible=p.layers[b.dataset.l]?.show!==false
  press(b,active===b.dataset.l)
  b.nextElementSibling.innerHTML=icon(visible?'eye':'hide')
  b.nextElementSibling.setAttribute('aria-pressed',String(!visible))
 }
 $('lname').textContent=layers[active]
 $('slider-z').parentElement.hidden=active==='light'
 $('clearCast').disabled=p.actor<0;$('pose').hidden=p.actor<0
 for(const b of all('.actor'))press(b,p.actor===+b.dataset.i)
 $('tip').lastElementChild.textContent=tab==='layers'?'Kéo để dịch lớp '+layers[active].toLowerCase()+'.':tab==='cast'?'Kéo để đặt chân nhân vật trên sàn.':'Kéo khung xem để dịch máy. Cuộn để thu phóng.'
 updateMeters();highlight();resize();showTime();dirty=true
}
for(const b of all('[data-tab]'))b.onclick=()=>{tab=b.dataset.tab;$('scroll').scrollTop=0;sync()}
function resize(){
 const {width:w,height:h}=$('stage').getBoundingClientRect(),[x,y]=ratios[p.ratio],s=Math.min((w-24)/x,(h-24)/y)
 $('film').style.width=Math.max(1,s*x)+'px';$('film').style.height=Math.max(1,s*y)+'px'
 if(screen.width!==x/2||screen.height!==y/2){screen.width=x/2;screen.height=y/2}
 dirty=true
}
new ResizeObserver(resize).observe($('stage'))
function actor(b){
 const {p,t,g,shadow,sprite}=b
 if(p.actor<0)return
 const scale=(p.ratio==='16:9'?.77:.89)*p.size/100
 const a=faceSide(body(p.actor,t*.37),p.yaw)
 a.f={look:Math.sign(p.yaw)*39,open:64*Math.min(1,Math.abs((t+.5)%3-1.5)*10),smile:49}
 a.aE=[-46,-166];a.bE=[47,-168];a.A=[-43,-108];a.B=[42,-112]
 shadow(p.ax,p.az,59*scale)
 sprite(p.ax,p.az,()=>drawSide(pencil(g),a,solve(a)),scale)
}
function paint(){
 dirty=false;render(ctx,p,frame/30,{actor})
 showTime()
}
function stamp(f){return String(Math.floor(f/30)).padStart(2,'0')+':'+String(f%30).padStart(2,'0')}
function showTime(){
 $('time').textContent=stamp(frame);$('end').textContent=stamp(p.duration*30)
 $('seek').max=max();$('seek').value=frame;track($('seek'))
}
function play(value){playing=value;last=0;rest=0;$('play').innerHTML=icon(playing?'pause':'play');$('play').setAttribute('aria-label',playing?'Tạm dừng':'Phát')}
function seek(f){play(false);frame=clamp(f,0,max());dirty=true;showTime()}
$('play').onclick=()=>{if(!playing&&frame>=max())frame=0;play(!playing)}
$('repeat').onclick=()=>{loop=!loop;press($('repeat'),loop)}
$('prev').onclick=()=>seek(frame-1);$('next').onclick=()=>seek(frame+1)
$('firstFrame').onclick=()=>seek(0);$('lastFrame').onclick=()=>seek(max())
$('seek').oninput=e=>seek(+e.target.value)
$('guide').onclick=()=>{$('safe').hidden=!$('safe').hidden;press($('guide'),!$('safe').hidden)}
$('big').onclick=()=>{const big=document.body.classList.toggle('big');press($('big'),big);if(big)window.scrollTo(0,0);resize()}
function animate(now){
 if(playing&&!document.hidden){
  rest+=(last?Math.min(250,now-last):0)*.03*(+$('speed').value)
  if(rest>=1){
   const step=Math.floor(rest);rest-=step;frame+=step
   if(frame>max()){if(loop)frame%=max()+1;else seek(max())}
   dirty=true
  }
 }
 last=now;if(dirty)paint()
 requestAnimationFrame(animate)
}
screen.onpointerdown=e=>{
 if(tab==='cast'&&p.actor<0){msg('Chọn nhân vật muốn thử trước nhé.');return}
 if(tab==='layers'&&p.layers[active]?.show===false){msg('Hãy bật lớp này trước khi kéo.');return}
 snapshot();const q=dimensions(screen),sc=q.W/screen.getBoundingClientRect().width
 drag={x:e.clientX,y:e.clientY,p:structuredClone(p),sc,playing}
 screen.setPointerCapture(e.pointerId);play(false)
}
screen.onpointermove=e=>{
 if(!drag)return
 const {x,y,p:old,sc}=drag,dx=(e.clientX-x)*sc,dy=(e.clientY-y)*sc
 if(tab==='layers'){
  const l=old.layers[active]||{}
  p.layers[active]={...l,x:Math.round(clamp((l.x||0)+dx,-450,450)),y:Math.round(clamp((l.y||0)+dy,-350,350))}
 }else if(tab==='cast'){
  const {W,H}=dimensions(screen),m=old.layers.mid||{},s=(m.scale||100)/100
  const cam=cameraState(old,frame/30,W,H,m.z||0),o=cam.point(old.ax,0,old.az)
  const depth=cam.f*(290+cam.rise)/Math.max(1,o.y+dy/s-cam.y0)
  const right=(o.x+dx/s-cam.W/2)*depth/cam.f+cam.travel
  p.ax=Math.round(clamp(right*Math.cos(cam.angle)+(depth-cam.d)*Math.sin(cam.angle),-350,350))
  p.az=Math.round(clamp((depth-cam.d)*Math.cos(cam.angle)-right*Math.sin(cam.angle)-(m.z||0),-155,290))
 }else{
  p.pan=Math.round(clamp(old.pan-dx*100/p.zoom,-240,240))
  p.tilt=Math.round(clamp(old.tilt+dy*100/p.zoom,-170,170))
 }
 updateMeters();dirty=true
}
screen.onlostpointercapture=()=>{if(drag){play(drag.playing);drag=null;store()}}
let scrollAt=0
screen.addEventListener('wheel',e=>{
 e.preventDefault()
 if(Date.now()-scrollAt>420)snapshot();scrollAt=Date.now()
 const sign=Math.sign(e.deltaY)
 if(tab==='layers'){
  const l=p.layers[active]||{}
  p.layers[active]={...l,scale:clamp((l.scale||100)-sign*4,60,180)}
 }else if(tab==='cast'&&p.actor>=0)p.size=clamp(p.size-sign*4,45,145)
 else p.zoom=clamp(p.zoom-sign*4,82,150)
 updateMeters();store();dirty=true
},{passive:false})
window.addEventListener('keydown',e=>{
 if($('dialog').open||e.target.matches('textarea,select,input'))return
 if(e.ctrlKey||e.metaKey){
  if(['z','y'].includes(e.key.toLowerCase())){e.preventDefault();stepHistory(e.key.toLowerCase()==='z'&&!e.shiftKey)}
  return
 }
 if(e.key==='Escape'&&document.body.classList.contains('big'))$('big').click()
 else if(e.key.toLowerCase()==='f')$('big').click()
 else if(e.code==='Space'&&!e.target.matches('button')){e.preventDefault();$('play').click()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();seek(frame+(e.key==='ArrowLeft'?-1:1))}
})
let resume=false,cancelled=false
const dlg=$('dialog')
function modal(isAnti){
 resume=playing;play(false)
 $('heading').textContent=isAnti?'Đưa cảnh vào Antigravity':'Xuất nền'
 $('handoff').hidden=!isAnti;$('outputs').hidden=isAnti
 $('note').textContent='';$('withCast').checked=false
 $('code').value=[
  'Dùng nền “'+find(p.id).name+'” cho cảnh phù hợp trong Hội Người Que. Đọc PROMPT-XUONG-NEN.md.',
  'Trong file dựng của tập hãy viết import { render as veNen } from "../lib_ep_v3/xuong-nen.mjs". Gọi veNen(ctx, cauHinh, giayTrongCanh, {actor}) mỗi khung hình. Đặt nhân vật V3 và đạo cụ trong hàm actor, giữa lớp sàn và lớp tiền cảnh. Dùng point, sprite và shadow của cảnh để giữ đúng vị trí tiếp đất. Phụ đề vẽ sau nền. Giữ đúng nguồn sáng, góc máy và thời lượng đã chọn.',
  p.actor<0?'Chọn nhân vật theo kịch bản.':'Nhân vật thử là '+cast[p.actor].name+'. Tham khảo vị trí ax, az, size và góc yaw để dựng động tác thật.',
  'Cấu hình JSON',JSON.stringify(p,null,2)
 ].join('\n\n')
 summary();dlg.showModal()
}
$('anti').onclick=()=>modal(true);$('export').onclick=()=>modal(false)
$('close').onclick=()=>dlg.close()
dlg.oncancel=e=>{if(loading){e.preventDefault();cancelled=true}}
dlg.onclose=()=>play(resume)
$('copy').onclick=async()=>{
 let ok=false
 try{await navigator.clipboard.writeText($('code').value);ok=true}catch{
  $('code').focus();$('code').select();try{ok=document.execCommand('copy')}catch{}
 }
 $('copy').textContent=ok?'Đã sao chép':'Bấm Ctrl + C'
 setTimeout(()=>$('copy').innerHTML=icon('copy')+'Sao chép',2000)
}
$('load').onclick=()=>$('jsonfile').click()
$('jsonfile').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 try{
  if(f.size>250000)throw Error('size')
  const source=JSON.parse(await f.text())
  if(source.v!==1||!sets.some(s=>s.id===source.id))throw Error('id')
  change(()=>{p=recipe(source);frame=0});$('q').value='';$('group').value='-1';library()
  msg('Đã mở '+find(p.id).name)
 }catch{msg('Chọn tệp JSON đã lưu từ Xưởng nền 2.5D.')}
 e.target.value=''
}
function dims(){
 const k=+$('res').value
 return ratios[p.ratio].map(n=>Math.round(n*k/2)*2)
}
function summary(){
 const f=$('format').value
 $('resrow').hidden=f==='json';$('castrow').hidden=p.actor<0||f==='json'
 const [w,h]=dims()
 const tip={mp4:p.duration+' giây · 30 fps · nền không tiếng',png:'Khung '+(frame+1)+' · Giữ nền trong suốt ở vùng trống',zip:'Một ảnh PNG cho mỗi lớp đang hiện ở khung '+(frame+1)+', kèm tệp JSON.',json:'Giữ máy quay, ánh sáng, các lớp và vị trí nhân vật để mở lại.'}
 $('summary').textContent=find(p.id).name+' · '+(f==='json'?'':w+' × '+h+' · ')+tip[f]
}
$('format').onchange=$('res').onchange=summary
const title=()=>p.id+'-'+p.light+'-'+p.cam
function save(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
const json=()=>new Blob([JSON.stringify(p,null,2)],{type:'application/json'})
$('jsonSave').onclick=()=>save(json(),title()+'.json')
const png=c=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('Không tạo được PNG.')),'image/png'))
const tick=()=>new Promise(r=>setTimeout(r,0))
async function movie(c,g,a,progress){
 const width=c.width,height=c.height,bitrate=width*height>1450000?9200000:5700000
 if(!await canEncodeVideo('avc',{width,height,bitrate}))throw Error('Máy chưa hỗ trợ xuất MP4 trong trình duyệt này. Lưu JSON rồi dùng lệnh Node trong PROMPT-XUONG-NEN.md.')
 const target=new BufferTarget(),out=new Output({format:new Mp4OutputFormat({fastStart:'in-memory'}),target})
 const source=new CanvasSource(c,{codec:'avc',bitrate,keyFrameInterval:2})
 out.addVideoTrack(source,{frameRate:30})
 try{
  await out.start()
  const count=p.duration*30
  for(let i=0;i<count;i++){
   if(cancelled)throw Error('Đã dừng xuất.')
   render(g,p,i/30,{actor:a})
   await source.add(i/30,1/30)
   if(i%5===0){progress((i+1)/count);await tick()}
  }
  await out.finalize()
  return new Blob([target.buffer],{type:'video/mp4'})
 }catch(err){if(out.state==='started')await out.cancel().catch(()=>{});throw err}
}
$('stop').onclick=()=>{cancelled=true}
$('start').onclick=async()=>{
 const f=$('format').value
 const pr=dlg.querySelector('progress')
 const progress=x=>{pr.value=x;$('note').textContent='Đang xuất '+Math.round(x*100)+'%'}
 cancelled=false;pr.hidden=false;progress(0)
 $('opts').disabled=$('start').disabled=$('close').disabled=loading=true;$('stop').hidden=false
 try{
  const [w,h]=dims(),c=cnv(w,h),g=c.getContext('2d')
  const a=$('withCast').checked?actor:null
  let blob
  if(f==='mp4')blob=await movie(c,g,a,progress)
  else if(f==='json')blob=json()
  else if(f==='png'){render(g,p,frame/30,{actor:a});blob=await png(c)}
  else{
   const pack={'cau-hinh.json':strToU8(JSON.stringify(p,null,2))}
   for(const [i,k] of Object.keys(layers).entries()){
    if(p.layers[k]?.show===false)continue
    if(cancelled)throw Error('Đã dừng xuất.')
    render(g,p,frame/30,{actor:a,only:k})
    pack[(i+1)+'-'+k+'.png']=new Uint8Array(await (await png(c)).arrayBuffer());progress((i+1)/6)
   }
   blob=new Blob([zipSync(pack,{level:0})],{type:'application/zip'})
  }
  if(cancelled)throw Error('Đã dừng xuất.')
  save(blob,title()+'.'+f);dlg.close();msg('Đã tạo tệp '+f.toUpperCase()+'. Xem trong mục tải xuống.')
 }catch(err){$('note').textContent=err.message}
 finally{pr.hidden=true;$('opts').disabled=$('start').disabled=$('close').disabled=loading=false;$('stop').hidden=true}
}
sync();play(playing);paint();library();requestAnimationFrame(animate)
