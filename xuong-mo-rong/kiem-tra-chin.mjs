// Verify the decoded pixels across the 9 cells, ignoring captions and bars.
// Each cell must have visible ink in every frame and move within each chapter.
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import path from 'node:path'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {nine,face9,quick9} from './video-chin.mjs'
import {manifest,out} from './video-chung.mjs'
const root=fileURLToPath(new URL('..',import.meta.url))
const exe=path.join(root,'.tools/ffbin/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')
async function verify(r){
  const pages=manifest(r),w=320,h=200,size=w*h
  const dec=spawn(exe,['-v','error','-xerror','-threads','3','-i',path.join(out,r.file),'-map','0:v:0','-an','-vf','scale=320:200:flags=area,format=gray','-f','rawvideo','pipe:1'],{windowsHide:true,stdio:['ignore','pipe','inherit']})
  const end=once(dec,'close')
  let start,frame=0,k=0,minInk=Infinity,minChange=Infinity,prev=Buffer.alloc(0)
  const changes=Array(9).fill(0)
  for await(const chunk of dec.stdout){
    const buf=prev.length?Buffer.concat([prev,chunk]):chunk
    let base=0
    for(;base+size<=buf.length;base+=size){
      const p=pages[k]
      if(frame===p.first){start=Buffer.from(buf.subarray(base,base+size));changes.fill(0)}
      for(let i=0;i<9;i++){
        // Exclude the card outline, corners and actor name.
        const x=10+i%3*103,y=24+Math.floor(i/3)*58
        let ink=0,delta=0
        for(let row=0;row<45;row++){
          let at=(y+row)*w+x
          const right=at+94
          for(;at<right;at++){
            const v=buf[base+at]
            if(v<180)ink++
            if(Math.abs(v-start[at])>14)delta++
          }
        }
        assert(ink>0,'Blank: '+r.id+' '+p.name+' cell '+(i+1)+' frame '+frame)
        minInk=Math.min(minInk,ink)
        if(delta>changes[i])changes[i]=delta
      }
      if(++frame===p.end){
        for(const [i,n] of changes.entries()){
          assert(n>0,'Static: '+r.id+' '+p.name+' cell '+(i+1))
          minChange=Math.min(minChange,n)
        }
        k++
      }
    }
    prev=buf.subarray(base)
  }
  assert.equal((await end)[0],0)
  assert.equal(frame,pages.at(-1).end)
  assert.equal(prev.length,0)
  console.log(r.id,{frame,cells:9*frame,chapters:k,minInk,minChange})
}
for(const r of [nine,quick9,face9])await verify(r)
