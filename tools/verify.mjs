import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {sample,cases} from '../src/shared/fixtures.mjs'
import {connect,groups} from '../src/shared/connect.mjs'
import {mount as ui} from '../src/ui/index.mjs'
const T=existsSync(new URL('../vendor/three.module.js',import.meta.url))?await import('../vendor/three.module.js'):await import('three')
assert.equal(T.REVISION,'187')
assert.equal(typeof connect,'function')
assert.equal(typeof ui,'function')
const frames=Object.keys(cases).map(sample)
for(const f of frames){
  assert.equal(f.slotsLeft,3-f.ahead)
  assert.equal(f.remaining+f.distance,390)
  assert.ok(!f.paused||f.dt===0)
}
assert.deepEqual(['chicken','last','rice'].map(k=>sample(k).slotsLeft),[2,1,0])
for(const [name,role] of [['npc','B'],['props','D']]){
  const {mount}=await import('../src/'+name+'/index.mjs')
  const slots=Object.fromEntries(groups[role].map(k=>[k,new T.Group()]))
  const api=mount({THREE:T,slots})
  for(const f of frames)api.update(Object.freeze({...f,dt:f.paused?0:1/60}))
  for(const [id,group] of Object.entries(slots)){
    assert.ok(group.children.length,id+' has no content')
    assert.ok(group.position.length()<1e-6,id+' moved parent')
    const box=new T.Box3().setFromObject(group)
    assert.ok(Number.isFinite(box.min.y),id+' bad bounds')
    if(['blue','red'].includes(id))assert.ok(box.max.y>=1.4&&box.max.y<=2.1,id+' height')
    if(['pair','crowd','bike'].includes(id)) {
      const [x,z]=id==='bike'?[.9,.35]:[1.2,.5]
      assert.ok(Math.max(box.max.x,-box.min.x)<=x+.06 && Math.max(box.max.z,-box.min.z)<=z+.06,id+' outside bounds')
    }
  }
  api.dispose()
  assert.ok(Object.values(slots).every(g=>!g.children.length),name+' did not dispose')
}
console.log('LUNCH-1 OK | '+frames.length+' fixtures | B/D bounds and dispose | C export only, inspect C in lab.html')
