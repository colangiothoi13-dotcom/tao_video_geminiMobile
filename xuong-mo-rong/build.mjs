import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {dep,bundle} from './bundle-web.mjs'
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir)
const read=f=>fs.readFileSync(f,'utf8')
const src=await bundle('app.mjs')
const font=fs.readFileSync(path.join(root,'tap-01-noi-doi-cinema/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf')).toString('base64')
const css=read(path.join(dir,'style.css')).replace('/*FONT*/',()=>font)
const license=read(path.join(dep('mediabunny'),'LICENSE'))
const html=read(path.join(dir,'index.html')).replace('/*CSS*/',()=>css).replace('/*JS*/',()=>src.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')).replace('<!--LICENSE-->',()=>'<template>'+license.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template>')
fs.writeFileSync(path.join(root,'Xuong-dien-2.5D.html'),html)
console.log('Xuong-dien-2.5D.html',Buffer.byteLength(html))
