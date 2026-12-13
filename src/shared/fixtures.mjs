// LUNCH-1 · 离散样例，仅供预览。主程序应传入相同结构的真实数据。
export const cases = {
  ready:'开始', countdown:'倒数', run:'跑步', boost:'冲刺', crowd:'人流', pair:'并排', bike:'单车',
  hit:'碰撞', pause:'暂停', choose:'选餐', chicken:'鸡腿', last:'最后一份', noodles:'面食', rice:'白饭', closed:'超时'
}
export function sample(key='run') {
  if (!Object.hasOwn(cases,key)) throw Error('Unknown fixture '+key)
  const result=['chicken','last','rice','noodles','closed'].includes(key)
  const phase=result?'result':['ready','countdown','choose'].includes(key)?key:'run'
  const paused=key==='pause', active=phase==='run'
  const t=({ready:0,countdown:0,choose:63.5,chicken:62,last:63.5,rice:65,noodles:68,closed:79})[key]??12
  const distance=active?72:key==='closed'?364:t?390:0
  const ahead=1+Number(t>=63)+Number(t>=65)
  const event=['crowd','pair','bike'].includes(key)?key:'none'
  const msg={chicken:'你跑赢了两位同学。',last:'抢到最后一份！',rice:'红外套与你同时到达，对手优先。',noodles:'鸡腿已售罄，换碗热面。',closed:'收摊了，下次别停太久。'}
  const cues=({boost:['boost'],hit:['hit'],crowd:['warning'],choose:['finish'],run:['bell']})[key]??(result?['serve']:[])
  return {
    round:1,phase,paused,t,dt:0,raceLeft:79-t,countdown:phase==='countdown'?3:0,chooseLeft:phase==='choose'?8:0,
    distance,remaining:390-distance,x:0,speed:active?(key==='boost'?9:key==='hit'?3:6):0,
    charges:active?(key==='boost'||key==='hit'?1:2):t===62?0:t===63.5?1:2,
    boostLeft:key==='boost'?2.2:0,hits:key==='hit'?1:0,rank:active?2:ahead,
    blue:{distance:Math.min(390,t*390/63),speed:t>=63||!t?0:390/63,finished:t>=63},
    red:{distance:Math.min(390,5.6*Math.min(t,55)+8.2*Math.max(0,t-55)),speed:t>=65||!t?0:t<55?5.6:8.2,finished:t>=65},
    event,warning:({crowd:'前方下课人流',bike:'右侧单车占道',pair:'同学并排走',hit:'碰撞减速'})[key]??'',
    stock:3,ahead,slotsLeft:3-ahead,choice:key==='noodles'?'noodles':'chicken',
    meal:result?key:'none',reason:msg[key]??'',muted:false,reducedMotion:false,cues
  }
}
