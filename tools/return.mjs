// Return only the role's own reviewed files. This tool does not send anything.
import {spawnSync} from 'node:child_process'
import {mkdirSync,readdirSync,lstatSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const [who,rev]=process.argv.slice(2)
if(!/^[BCD]$/.test(who||'')||!/^([1-9][0-9]?)$/.test(rev||''))throw Error('node tools/return.mjs B 1')
const folders={B:['src/npc'],C:['src/ui'],D:['src/props','submission']}[who]
const allowed=/\.(mjs|js|css|md|txt|json|png|jpe?g|webp|svg|glb|ogg|mp3|wav|woff2)$/i
const paths=[]
function collect(dir){
  if(lstatSync(dir).isSymbolicLink())throw Error('Link: '+dir)
  for(const name of readdirSync(dir)){
    const p=dir+'/'+name
    if(name.startsWith('.')||name==='node_modules'||name==='out')continue
    if(lstatSync(p).isSymbolicLink())throw Error('Link: '+p)
    if(lstatSync(p).isDirectory())collect(p)
    else if(allowed.test(p)&&!p.startsWith('submission/'))paths.push(p)
    else if(p.startsWith('submission/')&&/\.(md|txt)$/i.test(name))paths.push(p)
    else throw Error('Keep unneeded or large files outside delivery folders: '+p)
  }
}
folders.forEach(collect)
if(!paths.includes(folders[0]+'/index.mjs')||!paths.includes(folders[0]+'/STATUS.md'))throw Error('Missing entry or STATUS.md')
mkdirSync('out',{recursive:true})
const file='out/LUNCH-1-'+who+'-r'+rev+'.zip'
if(existsSync(file))throw Error('Existing ZIP, increase revision: '+file)
const linux=process.platform==='linux'
const result=spawnSync(linux?'zip':'tar',linux?['-q',file,...paths]:['-a','-cf',file,...paths],{stdio:'inherit'})
if(result.status!==0)throw Error('ZIP tool unavailable. Compress manually: '+folders.join(' + '))
console.log(file,paths)
