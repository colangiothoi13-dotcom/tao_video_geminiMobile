// Probe the ink of the drawings themselves, including all held objects.
// Lock one camera per action across all nine cells and the entire cycle.
import {createCanvas} from '@napi-rs/canvas'
import fs from 'node:fs'
import {actors,actions,drawFrame} from '../lib_ep_v3/khach-moi.mjs'
const c=createCanvas(300,240),g=c.getContext('2d'),result={}
g.lineCap=g.lineJoin='round'
g.translate(50,45);g.scale(.25,.25)
for(const a of actions){
  g.clearRect(-200,-180,1200,960)
  for(let i=0;i<actors.length;i++){
    const step=[3,6,8].includes(i)?4:10
    for(let t=0;t<a.frames+step-1;t+=step)
      drawFrame(g,a.id,i,Math.min(t,a.frames-1),{partner:(i+1)%actors.length})
  }
  const b=c.data()
  let left=c.width,right=0,top=c.height,bottom=0
  for(let i=3,p=0;i<b.length;i+=4,p++)if(b[i]>3){
    const y=Math.floor(p/c.width),x=p%c.width
    left=Math.min(left,x);right=Math.max(right,x)
    top=Math.min(top,y);bottom=Math.max(bottom,y)
  }
  const w=(right-left+1)*4,h=(bottom-top+1)*4
  if(w<=0||h<=0)throw Error(a.id)
  const centerX=(left+right+1)*2-200,centerY=(top+bottom+1)*2-180
  result[a.id]=[centerX,centerY,Math.floor(Math.min(.5,370/w,174/h)*1000)/1000]
}
fs.writeFileSync(new URL('./khung-9.json',import.meta.url),JSON.stringify(result,null,1).replace(/\[\s+([\d.-]+),\s+([\d.-]+),\s+([\d.-]+)\s+\]/g,'[$1, $2, $3]')+'\n')
console.log(Object.keys(result).length,'cameras',result.dung,result.chay,result.tiepsuc,result.thang)
