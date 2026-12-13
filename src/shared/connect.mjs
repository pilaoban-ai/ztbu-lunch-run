import {mount as people} from '../npc/index.mjs'
import {mount as ui} from '../ui/index.mjs'
import {mount as props} from '../props/index.mjs'

export const groups = {B:['blue','red','crowd','pair'],D:['bike','tree','lamp','cone']}
export function connect(THREE,scene,hud) {
  const slots={}
  function make(keys){
    return Object.fromEntries(keys.map(key=>{
      const group=new THREE.Group()
      group.name=key
      scene.add(group)
      slots[key]=group
      return [key,group]
    }))
  }
  const modules=[people({THREE,slots:make(groups.B)}),props({THREE,slots:make(groups.D)}),ui({THREE,hud})]
  return {
    slots,
    update(frame){for(const mod of modules)mod.update(frame)},
    unlock(){for(const mod of modules)mod.unlock?.()},
    dispose(){
      for(const mod of modules)mod.dispose()
      for(const obj of Object.values(slots))obj.removeFromParent()
    }
  }
}
