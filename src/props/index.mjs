// D 替换几何体，保留同名挂点。所有网格以底面为 y=0。
export function mount({THREE:T,slots}){
  const objects=[]
  function put(key,geo,color,x,y,z=0){
    const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color}))
    mesh.position.set(x,y,z)
    slots[key].add(mesh)
    objects.push(mesh)
  }
  for(const x of [-.55,.55])put('bike',new T.TorusGeometry(.31,.035,8,24),0x1e3942,x,.345)
  put('bike',new T.BoxGeometry(1.18,.16,.12),0x049f98,0,.49)
  put('bike',new T.BoxGeometry(.075,.65,.075),0x049f98,.55,.68)
  put('bike',new T.BoxGeometry(.08,.07,.65),0x263b47,.55,1)
  put('bike',new T.BoxGeometry(.28,.09,.16),0x253647,-.36,.74)
  put('tree',new T.CylinderGeometry(.13,.18,2.9,9),0x774f2e,0,1.45)
  put('tree',new T.IcosahedronGeometry(1.42,1),0xe7a42a,0,3.59)
  put('lamp',new T.CylinderGeometry(.07,.10,4,10),0x21435c,0,2)
  put('lamp',new T.BoxGeometry(1.1,.15,.3),0xfff4c8,-.44,4)
  put('cone',new T.ConeGeometry(.21,.62,12),0xfd6725,0,.31)
  return {update(){},dispose(){
    for(const m of objects){m.removeFromParent();m.geometry.dispose();m.material.dispose()}
  }}
}
