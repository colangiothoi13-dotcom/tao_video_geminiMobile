import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
import {createRequire} from 'node:module';
import {loadImage,createCanvas} from '@napi-rs/canvas';
import * as v from '../lib_ep_v3/quay-mat-164.mjs';
import * as old from '../hanh-dong-v3.mjs';
const dir=path.dirname(fileURLToPath(import.meta.url));
process.chdir(path.dirname(dir));
await v.prepare(v.cast.map(a=>'Dan-nguoi-que/'+a.file+'.png'),loadImage,createCanvas);
const board=createCanvas(6*194,7*184),p=board.getContext('2d');
p.fillStyle='#f6f6ec';p.fillRect(0,0,board.width,board.height);
for(const [r,a] of [-78,-40,-1,0,1,40,78].entries())for(let i=0;i<6;i++){
  p.save();p.translate((i+.5)*194,(r+.5)*184+12);p.scale(.79,.79);
  const o=v.turnHead(v.body(i,0),a,{look:a*.6});
  o.paintHead(v.pencil(p),o,[0,0],0);p.restore();
}
fs.writeFileSync(path.join(dir,'Goc-mat.png'),board.toBuffer('image/png'));
const c=createCanvas(400,290),g=c.getContext('2d');
assert.equal(v.actions.length,164);
const active=[];
let count=0,drawn=0;
for(const a of v.actions){
  if(v.drawFrame(null,a.id,1,0).actor.face.yaw!=null)active.push(a.id);
  for(let i=0;i<6;i++){
    for(let f=0;f<a.frames;f++){
      const r=v.drawFrame(null,a.id,i,f),prev=old.drawFrame(null,a.id,i,f);
      for(const who of ['actor','partner'])if(prev[who]){
        assert.deepEqual(r[who].points,prev[who].points);
        assert.equal(r[who].farArm,prev[who].farArm);
        const y=r[who].face.yaw;
        assert.ok(y==null||Number.isFinite(y)&&Math.abs(y)<=90);
      }
      count++;
    }
    for(const flip of [true,false])for(const gaze of ['auto','glance']){
      const f=Math.floor(a.frames*(gaze==='auto' ? .29 : .48));
      const z=v.render(c,{id:a.id,i,j:(i+1)%6,gaze,flip},f,{theme:'clear'});
      const yaw=z.actor.face.yaw;
      if(gaze==='glance')assert.ok(Number.isFinite(yaw));
      if(yaw!=null)assert.ok(Math.abs(yaw+v.drawFrame(null,a.id,i,f,{flip:!flip,gaze}).actor.face.yaw)<1e-6);
      drawn++;
    }
  }
}
const track=[[0,72],[30,0],[90,-70]];
assert.equal(v.drawFrame(null,'chay',2,90,{gaze:track}).actor.face.yaw,-70);
assert.equal(v.drawFrame(null,'chay',2,90,{gaze:track,flip:true}).actor.face.yaw,70);
assert.deepEqual(v.drawFrame(null,'chay',4,2,{gaze:'legacy'}),old.drawFrame(null,'chay',4,2));
console.log({count,drawn,auto:active.length,active:active.join(',')});
if(process.argv.includes('--browser')){
 const {chromium}=createRequire(import.meta.url)(path.resolve('../MoStudio/node_modules/playwright-core'));
 const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking','--no-first-run']});
 try{
  const pg=await browser.newPage({viewport:{width:1366,height:830}}),errors=[];
  pg.on('pageerror',e=>errors.push(e.message));
  await pg.goto(pathToFileURL(path.resolve('Dong-tac-164-quay-mat.html')).href+'#chay/2/4/12');
  await pg.waitForFunction(()=>document.querySelector('#gaze')&&document.querySelectorAll('#cast button').length===6,null,{timeout:15000});
  const digest=()=>pg.locator('#screen').evaluate(c=>c.toDataURL().slice(-3700));
  assert.equal(await pg.locator('#gaze').inputValue(),'auto');
  const normal=await digest();
  await pg.screenshot({path:path.join(dir,'Xuong.png')});
  await pg.selectOption('#gaze','legacy');assert.ok(normal!==await digest());
  await pg.selectOption('#gaze','glance');await pg.click('#add');
  await pg.selectOption('#gaze','-78');await pg.click('#runQ');
  assert.equal(await pg.locator('#gaze').inputValue(),'glance');
  await pg.setViewportSize({width:390,height:820});
  console.log('mobile overflow',await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Edge OK');
 }finally{await browser.close()}
}
