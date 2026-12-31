// Run with Node. No third-party dependencies.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
const dir=dirname(fileURLToPath(import.meta.url)),index=resolve(dir,'../index.html');
const read=p=>readFileSync(p,'utf8').replaceAll('\r\n','\n');
const old=read(index);
let html=old;
for(const name of ['settings','film','explore','rooms','life']){
 const begin='// @campus-begin '+name+'\n',end='// @campus-end '+name+'\n';
 const a=html.indexOf(begin),b=html.indexOf(end);
 if(a<0||b<=a||a!==html.lastIndexOf(begin)||b!==html.lastIndexOf(end))throw Error('Missing or repeated boundary: '+name);
 const src=read(resolve(dir,name+'.js')).trimEnd();
 if(/<\/script/i.test(src))throw Error('Closing script tag in '+name);
 html=html.slice(0,a+begin.length)+src+'\n'+html.slice(b);
}
const code=html.split('<script type="module">')[1]?.split('</script>')[0];
if(!code)throw Error('Game module missing');
new (Object.getPrototypeOf(async()=>{}).constructor)(code);
if(process.argv.includes('--check')){
 if(html!==old)throw Error('Run node campus-src/build.mjs and commit index.html');
}else if(html!==old)writeFileSync(index,html);
console.log('Campus modules in sync');
