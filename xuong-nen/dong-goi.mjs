import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir)
const modules=[path.join(dir,'node_modules'),path.join(root,'node_modules'),path.resolve(root,'../MoStudio/node_modules')]
const read=f=>fs.readFileSync(f,'utf8')
const deps=name=>modules.find(x=>fs.existsSync(path.join(x,name)))
const {build}=createRequire(import.meta.url)(path.join(deps('esbuild'),'esbuild'))
const result=await build({entryPoints:[path.join(dir,'app.mjs')],nodePaths:modules,bundle:true,write:false,format:'iife',platform:'browser',target:'chrome119',minify:true,legalComments:'inline',plugins:[{
 name:'v3-web',setup(engine){
  engine.onLoad({filter:/hanh-dong-v3\.mjs$/},args=>{
   const s=read(args.path)
   return {contents:s.slice(s.indexOf('// mat.mjs'),s.lastIndexOf('// cli.mjs'))+s.slice(s.lastIndexOf('export {')),loader:'js'}
  })
 }
}]})
const license=['mediabunny','fflate'].map(lib=>lib+'\n'+read(path.join(deps(lib),lib,'LICENSE'))).join('\n\n')
const css=read(path.join(dir,'giao-dien.css')).replace('/*FONT*/',fs.readFileSync(path.join(root,'tap-01-noi-doi-cinema/hf-project/assets/fonts/BeVietnamPro-ExtraBold.ttf')).toString('base64'))
const html=read(path.join(dir,'xuong.html')).replace('/*STYLE*/',()=>css).replace('/*CODE*/',()=>result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')).replace('<!--LICENSE-->',()=>license.replaceAll('&','&amp;').replaceAll('<','&lt;'))
fs.writeFileSync(path.join(root,'Xuong-nen-2.5D.html'),html)
console.log('Xuong-nen-2.5D.html',Buffer.byteLength(html))
