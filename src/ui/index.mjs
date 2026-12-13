// C 替换本模块。示例只显示信息，不负责规则和按键。用 textContent 写动态文字。
export function mount({hud}) {
  const wrap=document.createElement('div')
  wrap.style.cssText='position:absolute;inset:0;pointer-events:none;color:white;font:700 clamp(14px,1.8vw,24px)/1.55 system-ui'
  const label=(css)=>{
    const el=document.createElement('div')
    el.style.cssText='position:absolute;background:#102837ed;padding:.45em .85em;border-radius:12px;white-space:pre-line;'+css
    wrap.append(el)
    return el
  }
  const top=label('top:4%;left:3%')
  const stock=label('top:4%;right:3%;color:#ffdb72')
  const info=label('bottom:5%;left:50%;transform:translateX(-50%);text-align:center;min-width:40%;color:#88f1d1')
  hud.append(wrap)
  return {
    unlock(){ /* 仅在用户交互后初始化声音 */ },
    update(f){
      top.textContent=Math.ceil(f.remaining)+' m  /  '+Math.ceil(f.raceLeft)+' s'
      stock.textContent='鸡腿 · 还可排 '+f.slotsLeft+' 人'
      const meals={chicken:'鸡腿',last:'最后一份鸡腿',rice:'白饭',noodles:'面食',closed:'收摊了'}
      const lines={
        ready:'干饭行动 · 郑工商\nW 出发   A/D 横移   S 刹车   Shift 冲刺',
        countdown:'准备出发  '+f.countdown,
        run:(f.warning||'第 '+f.rank+' 名')+'    冲刺  '+f.charges+' / 2',
        choose:'前面 '+f.ahead+' 人，鸡腿共 '+f.stock+' 份\nA 鸡腿   D 面食   Enter 确认',
        result:meals[f.meal]+'  /  '+f.t.toFixed(1)+' s\n'+f.reason
      }
      info.textContent=f.paused?'已暂停  ·  Esc 继续':lines[f.phase]
    },
    dispose(){wrap.remove()}
  }
}
