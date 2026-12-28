import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import fs from 'node:fs'
import {sets,preset,render,ratios} from '../lib_ep_v3/xuong-nen.mjs'
GlobalFonts.registerFromPath('tap-01-noi-doi-cinema/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf','V')
const ratio=process.argv[2]||'9:16',w=ratio==='9:16'?306:448,h=Math.round(w*ratios[ratio][1]/ratios[ratio][0]),n=ratio==='9:16'?5:3
const a=createCanvas(n*w,Math.ceil(sets.length/n)*(h+34)),g=a.getContext('2d'),c=createCanvas(w,h)
g.fillStyle='#142e32';g.fillRect(0,0,a.width,a.height);g.font='16px V';g.fillStyle='white';g.textAlign='center'
for(let i=0;i<sets.length;i++){
 const s=sets[i],p=preset(s.id),x=i%n*w,y=Math.floor(i/n)*(h+34)
 p.ratio=ratio
 const time=performance.now()
 render(c.getContext('2d'),p,s.id==='wipe'?3.07:3.3,{createCanvas})
 console.log(s.id,Math.round(performance.now()-time))
 g.drawImage(c,x,y)
 g.fillText(s.name,x+w/2,y+h+23)
}
fs.writeFileSync('xuong-nen/'+(ratio==='9:16'?'Bo-nen':'Ngang')+'.jpg',a.toBuffer('image/jpeg',92))
