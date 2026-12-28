import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {cast} from '../lib_ep_v3/quay-mat-164.mjs';
const dir=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(dir);
const src=path.resolve(root,'../Kho-dong-tac');
const modules=[path.resolve(root,'node_modules'),path.resolve(src,'node_modules'),path.resolve(root,'../MoStudio/node_modules')];
const read=file=>fs.readFileSync(file,'utf8');
const template=name=>read(path.join(src,name));
const deps=name=>path.join(modules.find(m=>fs.existsSync(path.join(m,name))),name);
const {build}=createRequire(import.meta.url)(deps('esbuild'));
const source=template('app.mjs');
const app="import {prepare,drawHead,cast,byId,groups,actions,drawFrame,render,packet,motionData,paintStage} from './lib_ep_v3/quay-mat-164.mjs';\n"+
  source.slice(source.indexOf('import {Output,'))
   .replaceAll('hoi.164.','hoi.quay.164.')
   .replace("packet({id:'vay',i:0,j:1})","packet({id:'chay',i:2,j:1,gaze:'auto'})")
   .replace('{partner:a.j,flip:a.flip,props:a.props,debug:', '{...a,partner:a.j,debug:')
   .replace("$('flip').checked=a.flip;", "$('gaze').value=String(a.gaze);$('flip').checked=a.flip;")
   .replace("$('debug').onchange=paint;", "$('gaze').onchange=e=>choose({gaze:Number.isFinite(Number(e.target.value))?Number(e.target.value):e.target.value});$('debug').onchange=paint;")
   .replace('Dùng thư viện Hội Người Que.', 'Dùng drawFrame hoặc render từ lib_ep_v3/quay-mat-164.mjs và đọc PROMPT-QUAY-MAT-164.md. Truyền đúng gaze, flip và partner: j.')
   .replace('<p><b>Ghép.', '<p><b>Quay mặt.</b> Tự nhiên theo động tác. Ngoái nhìn rồi trở lại dùng khi cần một nhịp phản ứng. Lật ngang đảo cả người và hướng nhìn. Đổi sang Bản gốc để so sánh. Mỗi cảnh lưu lựa chọn riêng.</p><p><b>Ghép.')
   .replace('DONG-TAC-MUSE.md','PROMPT-QUAY-MAT-164.md')
   .replaceAll('Muse','Anti');
if(!app.includes('...a,partner:a.j,debug')||!app.includes("gaze').onchange"))throw Error('Kiểm tra lại mẫu xưởng chuyển động');
const output=await build({stdin:{contents:app,resolveDir:root},nodePaths:modules,bundle:true,write:false,format:'iife',platform:'browser',target:'chrome119',minify:true,charset:'utf8',plugins:[{
  name:'v3-web',setup(engine){
    engine.onLoad({filter:/hanh-dong-v3\.mjs$/},args=>{
      const s=read(args.path);
      return {contents:s.slice(s.indexOf('// mat.mjs'),s.lastIndexOf('// cli.mjs'))+s.slice(s.lastIndexOf('export {')),loader:'js'};
    });
  }
}]});
const input='<label class="gaze" for="gaze">Hướng mặt<select id="gaze"><option value="auto">Tự nhiên theo động tác</option><option value="glance">Ngoái nhìn rồi trở lại</option><option value="front">Nhìn thẳng</option><option value="40">Nghiêng phải 40°</option><option value="-40">Nghiêng trái 40°</option><option value="78">Nhìn phải 78°</option><option value="-78">Nhìn trái 78°</option><option value="legacy">Bản gốc để so sánh</option></select></label>';
const css='.gaze{display:grid;gap:7px;font-weight:650;font-size:14px;grid-column:1/-1}.gaze select{width:100%;min-width:0;padding:8px 6px;font-size:13px;color:#185644;background:#eef7f2;border-color:#bbd5c9} @media(max-width:1030px){.gaze{grid-row:5;display:flex;align-items:center}.gaze select{flex:1}}';
const data=cast.map(c=>'data:image/png;base64,'+fs.readFileSync(path.join(root,'Dan-nguoi-que',c.file+'.png')).toString('base64'));
const notice=['mediabunny','fflate'].map(k=>read(path.join(deps(k),'LICENSE'))).join('\n\n');
const doc=template('trang.html').replaceAll('Muse','Anti')
  .replace('Xưởng chuyển động</title>','164 động tác quay mặt</title>')
  .replace('XƯỞNG CHUYỂN ĐỘNG','CHUYỂN ĐỘNG · QUAY MẶT')
  .replace('<div class="rule"></div>',input)
  .replace('/*STYLE*/',()=>template('giao-dien.css')+css)
  .replace('/*IMAGES*/',()=>JSON.stringify(data))
  .replace('/*APP*/',()=>output.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
  .replace('<!--NOTICE-->',()=>'<template>'+notice.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template>');
if(!doc.includes('id="gaze"'))throw Error('Chưa ghép điều khiển hướng mặt');
fs.writeFileSync(path.join(root,'Dong-tac-164-quay-mat.html'),doc);
console.log('Dong-tac-164-quay-mat.html',Buffer.byteLength(doc));
