// B 替换这个示例。只改子物体。正面朝 -Z，背包是 +Z。
export function mount({THREE:T,slots}) {
  const bodyGeo=new T.BoxGeometry(.45,.78,.3)
  const headGeo=new T.SphereGeometry(.19,12,8)
  const packGeo=new T.BoxGeometry(.35,.52,.18)
  const legGeo=new T.BoxGeometry(.17,.73,.19)
  const materials=new Map(), actors=[]
  function person(key,x,color) {
    const root=new T.Group()
    root.position.x=x
    slots[key].add(root)
    function add(geo,hex,x,y,z){
      if(!materials.has(hex)) materials.set(hex,new T.MeshStandardMaterial({color:hex}))
      const mesh=new T.Mesh(geo,materials.get(hex))
      mesh.position.set(x,y,z)
      root.add(mesh)
      return mesh
    }
    add(bodyGeo,color,0,1.08,0)
    add(headGeo,0x32271f,0,1.62,0)
    const bag=add(packGeo,key==='blue'?0x1765ed:0x572625,0,1.10,.21)
    bag.name='bag'
    const legs=[-1,1].map(side=>add(legGeo,0x253045,.115*side,.37,0))
    actors.push({root,key,legs})
  }
  person('blue',0,0xe4c59e)
  person('red',0,0xef3821)
  for(const x of [-.92,0,.92])person('crowd',x,0x2d7876)
  for(const x of [-.78,.78])person('pair',x,0x8e6aa0)
  let clock=0, previous=0
  return {
    update(f){
      if(previous!==f.round){clock=0; previous=f.round}
      if(f.phase==='run'&&!f.paused)clock+=f.dt
      for(const {legs,key} of actors) {
        const angle=f.phase==='run'&&!f[key]?.finished?Math.sin(clock*10+(key==='red'?2:0))*.5:0
        legs[0].rotation.x=angle
        legs[1].rotation.x=-angle
      }
    },
    dispose(){
      actors.forEach(a=>a.root.removeFromParent())
      for(const geometry of [headGeo,bodyGeo,packGeo,legGeo])geometry.dispose()
      for(const m of materials.values())m.dispose()
    }
  }
}
