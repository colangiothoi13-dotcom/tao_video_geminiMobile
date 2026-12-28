import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir)
const libs=[path.join(dir,'node_modules'),path.join(root,'node_modules'),path.resolve(root,'../MoStudio/node_modules')]
const read=f=>fs.readFileSync(f,'utf8')
export const dep=name=>path.join(libs.find(d=>fs.existsSync(path.join(d,name))),name)
const {build}=createRequire(import.meta.url)(dep('esbuild'))
export const bundle=(entry,globalName)=>build({entryPoints:[path.join(dir,entry)],globalName,bundle:true,loader:{'.txt':'text'},nodePaths:libs,write:false,platform:'browser',format:'iife',target:'chrome119',minify:true,legalComments:'inline',plugins:[{
 name:'v3-web',setup(engine){
  engine.onLoad({filter:/hanh-dong-v3\.mjs$/},args=>{
   const s=read(args.path)
   return {contents:s.slice(s.indexOf('// mat.mjs'),s.lastIndexOf('// cli.mjs'))+s.slice(s.lastIndexOf('export {')),loader:'js'}
  })
 }
}]})
