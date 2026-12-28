import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const {chromium}=require(require.resolve('playwright-core',{paths:[path.resolve('xuong-nen'),path.resolve('../MoStudio')]}))
const out='xuong-nen/qa/'
fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking','--no-first-run']})
try{
 const page=await browser.newPage({viewport:{width:1400,height:874},acceptDownloads:true,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>{console.log('error',e);errors.push(String(e))})
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 const el=s=>page.locator(s)
 const click=s=>el(s).click()
 const opts=async(s,v)=>el(s).selectOption(v)
 const shot=async(s)=>{await page.waitForTimeout(230);await page.screenshot({path:out+s+'.png',fullPage:true})}
 page.setDefaultTimeout(5300)
 await page.goto(pathToFileURL(path.resolve('Xuong-nen-2.5D.html')).href)
 await shot('desktop')
 console.log('tiles',await el('.tile').count(),await page.title())
 assert.equal(await el('.tile').count(),15)
 await click('[data-id=pho]');await click('#next');await click('[data-tab=cast]');await click('[data-i="4"]')
 await shot('cast')
 await page.setViewportSize({width:386,height:830});await shot('mobile')
 await page.setViewportSize({width:1260,height:745});await click('[data-tab=layers]');await opts('#ratio','16:9');await shot('layers')
 await page.setViewportSize({width:1360,height:768})
 const getDownload=async(sel,name)=>{
  const [download]=await Promise.all([page.waitForEvent('download',{timeout:65000}),click(sel)])
  await download.saveAs(out+name)
  console.log(name,fs.statSync(out+name).size)
  return fs.readFileSync(out+name)
 }
 const drag=async()=>{
  const r=await el('#screen').boundingBox()
  const x=r.x+r.width*.5,y=r.y+r.height*.5
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+42,y-26,{steps:4});await page.mouse.up()
 }
 await drag()
 assert(+await el('#slider-x').inputValue()>0)
 await click('#undo');assert.equal(await el('#slider-x').inputValue(),'0')
 await click('#redo')
 await el('#slider-z').focus();await page.keyboard.press('ArrowRight')
 assert.equal(await el('#slider-z').inputValue(),'1')
 await click('[data-l=midbg]+button');await click('[data-l=midbg]+button')
 await click('[data-tab=cast]');await drag()
 assert(+await el('#slider-ax').inputValue()>0)
 await click('[data-tab=cam]')
 await opts('#camera','rack')
 await el('#duration').fill('2');await el('#duration').press('Enter');await el('#duration').blur()
 await opts('#ratio','9:16')
 await click('[data-sun=night]');await click('#lastFrame')
 assert.equal(await el('#time').textContent(),'01:29')
 await click('#anti')
 const raw=JSON.parse((await el('#code').inputValue()).split('Cấu hình JSON')[1])
 assert.equal(raw.layers.fg.z,1);assert.equal(raw.actor,4);assert.equal(raw.light,'night');assert.equal(raw.cam,'rack')
 await shot('anti')
 const rawFile=await getDownload('#jsonSave','tap.json')
 assert.deepEqual(JSON.parse(rawFile.toString()),raw)
 await click('#close')

 await el('#q').fill('thu vien')
 assert.equal(await el('.tile').count(),1)
 await click('[data-id=sach]');await el('#q').fill('')
 await el('#jsonfile').setInputFiles(out+'tap.json')
 assert.equal(await el('#title').innerText(),'Phố đèn lồng')
 await click('#export');await opts('#format','png')
 await getDownload('#start','sach.png')
 await click('#export');await opts('#format','zip');await el('#withCast').check()
 const buf=await getDownload('#start','layer.zip')
 const {unzipSync}=require(require.resolve('fflate',{paths:[path.resolve('xuong-nen'),path.resolve('../MoStudio')]}))
 const unpacked=unzipSync(buf)
 assert.equal(Object.keys(unpacked).length,7)
 await click('#export');await opts('#format','mp4');await shot('download')
 const ok=await page.evaluate(async()=>typeof VideoEncoder!=='undefined'&&(await VideoEncoder.isConfigSupported({codec:'avc1.640033',width:1080,height:1920,bitrate:9000000,framerate:30})).supported)
 console.log('MP4 support',ok)
 if(ok){
   const data=await getDownload('#start','video.mp4')
   assert.equal(data.subarray(4,8).toString(),'ftyp')
 }else await click('#close')
 for(const scene of ['sen','bep','bien','lang','lop','rung','tram','khach','doi','sach','studio','sao','wipe','split']){
  await click('[data-id='+scene+']')
  await click('#next')
 }
 await click('#play');await page.waitForTimeout(500);await click('#play')
 assert(+await el('#seek').inputValue()>1)
 await opts('#first','lop');await opts('#second','rung');await click('#big');await page.keyboard.press('Escape')
 await page.reload()
 await page.waitForSelector('.tile')
 assert.equal(await el('#title').innerText(),'Chia đôi cảnh')
 for(const w of [1536,1024,940,825,702,380,320]){
  await page.setViewportSize({width:w,height:800})
  await page.waitForTimeout(140)
  const gap=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  assert(gap<2,'overflow '+w+' '+gap)
 }
 console.log('Offline controls and exports tested')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
