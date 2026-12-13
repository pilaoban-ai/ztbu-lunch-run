import http from 'node:http'
import {readFile,realpath,access} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=await realpath(fileURLToPath(new URL('../',import.meta.url)))
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.woff2':'font/woff2','.json':'application/json','.glb':'model/gltf-binary'}
const fromSource=await access(path.join(root,'vendor/three.module.js')).then(()=>false,()=>true)
const server=http.createServer(async(req,res)=>{
  try{
    const u=new URL(req.url,'http://127.0.0.1')
    let name=decodeURIComponent(u.pathname.slice(1))||'lab.html'
    if(name==='favicon.ico'){res.writeHead(204);res.end();return}
    if(!['GET','HEAD'].includes(req.method)||name.includes('..')||name.includes('\\')||name.includes(':')||!(/^(src|vendor)\//.test(name)||['lab.html','tools/lab.mjs'].includes(name)))throw Error()
    if(fromSource&&name.startsWith('vendor/'))name=name.replace('vendor/','node_modules/three/build/')
    const file=await realpath(path.join(root,name))
    const mime=types[path.extname(file).toLowerCase()]
    if(!file.startsWith(root+path.sep)||!mime)throw Error()
    const buf=await readFile(file)
    res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
    res.end(buf)
  }catch{res.writeHead(404);res.end('Not found')}
})
server.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/lab.html'))
