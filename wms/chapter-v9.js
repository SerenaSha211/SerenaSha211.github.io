// Shared case-study masthead, isolated from chapter-specific styles.
customElements.define('wms-chapter',class extends HTMLElement{
 connectedCallback(){
 if(this.shadowRoot)return
 const root=this.attachShadow({mode:'open'}), current=+this.getAttribute('number')
 const titles=['概述','质检工作台','拣货与补货','设计规范','管理与业务','项目回顾']
 const paths=['index','inspection','picking','design-system']
 const pad=n=>'0'+n
 const links=titles.map((label,i)=>{
 const title=pad(i+1)+'　'+label
 return i>=paths.length?'<span title="筹备中" aria-disabled="true">'+title+'</span>':'<a '+(i===current-1?'aria-current="page" href="#chapterStart"':'href="./'+paths[i]+'.html"')+'>'+title+'</a>'
 }).join('')
 const arrow=d=>{
 const i=current-1+d,icon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path '+(d===1?'transform="rotate(180 12 12)"':'')+' d="M21 12H3m6-6-6 6 6 6"/></svg>'
 return paths[i]?'<a aria-label="'+(d>0?'下一章':'上一章')+' '+titles[i]+'" href="./'+paths[i]+'.html">'+icon+'</a>':'<span aria-hidden="true">'+icon+'</span>'
 }
 root.innerHTML=`<style>
 :host{display:block;position:sticky;top:0;z-index:40;height:64px;color:#1d1d1f;background:white;box-shadow:0 1px #161e301a;font:500 14px/1.4 "Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0}
 *{box-sizing:border-box} a,button{color:inherit;text-decoration:none;white-space:nowrap;cursor:pointer}button{font:inherit;background:none;border:0}
 .wrap{height:100%;margin:auto;width:min(92%,1640px);display:grid;grid-template-columns:1fr auto 1fr;align-items:center}
 strong{font:800 18px/1 Arial,sans-serif;letter-spacing:-.35px}
 nav,.tools,.tools>*{display:flex;align-items:center}nav{height:100%;gap:clamp(20px,2.1vw,44px)}
 nav>*{display:grid;place-items:center;height:100%;color:#545961;white-space:nowrap}
 [aria-current]{box-shadow:inset 0 -3px #1677ff;font-weight:bold;color:#1164d7}
 nav span{color:#858b96}.tools{justify-self:end;gap:6px}
 .tools>*{justify-content:center;height:34px;width:34px;color:#1164d7;background:#f3f7ff;border-radius:50%}
 .tools span{color:#aab8ca;background:#f7f9fc}
 .tools .work{border:1px solid #dde2eb;background:white;width:auto;padding:0 14px;gap:7px;margin-left:8px;border-radius:20px;color:#202631;font-size:13px}
 .tools a:hover,.tools button:hover{background:#ecf4ff;border-color:#bedaff}a:hover,button:hover{color:#0765dd}
 :focus-visible{outline:2px solid #1677ff;outline-offset:2px}
 .tools button{display:none}
 .inner{display:none;position:absolute;background:#fff;top:100%;border:1px solid #e7ebf0;box-shadow:0 14px 30px #17365a14;padding:18px;gap:8px;grid-template-columns:repeat(3,1fr);border-radius:8px;left:50%;transform:translateX(-50%);width:min(92vw,560px)}
 .inner a{padding:7px}.inner.visible{display:grid}
 @media(max-width:1180px){
 :host{height:56px}.wrap{grid-template-columns:auto 1fr}strong{font-size:16px}
 nav{display:none;position:absolute;top:100%;background:white;left:0;right:0;box-shadow:0 10px 18px #15263d15;height:auto;padding:8px 4% 14px}
 nav.visible{display:grid;gap:0;max-height:calc(100dvh - 56px);overflow:auto}
 nav>*{display:block;padding:12px 8px}[aria-current]{box-shadow:none;background:#f2f7ff}
 .tools button{display:flex;gap:6px;border-radius:6px;width:auto;padding:0 10px}.inner.visible{position:static;transform:none;grid-template-columns:1fr 1fr;padding:5px;border:none;box-shadow:none;font-size:13px}
 }
 @media(max-width:548px){.tools>*:not(.work,button){display:none}.tools .work{margin-left:0;padding:0 10px}.tools button{font-size:12px}.wrap{width:94%}strong{font-size:15px}}
 @media(max-width:360px){.tools .work svg,.tools button b{display:none}}
 </style><div class="wrap"><strong><a href="/#/work" target="_top" aria-label="WMS / 2.0，返回作品集">WMS / 2.0</a></strong>
 <nav aria-label="WMS 章节" id="chapters">${links}</nav>
 <div class="tools">${arrow(-1)+arrow(1)}<button aria-controls="chapters" aria-expanded="false"><b>${pad(current)}</b>章节 ☰</button>
 <a class="work" href="/#/work" target="_top"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="5" height="5" rx=".6"/><rect x="10" y="1" width="5" height="5" rx=".6"/><rect x="1" y="10" width="5" height="5" rx=".6"/><rect x="10" y="10" width="5" height="5" rx=".6"/></svg>返回作品集</a></div></div>`
 const menu=root.querySelector('button'),nav=root.querySelector('nav'),active=nav.querySelector('[aria-current]'),sub=document.createElement('div')
 const jump=this.getAttribute('jump')
 sub.className='inner'
 if(jump){
 sub.innerHTML=jump.split('|').map(a=>{const [id,t]=a.split(':');return '<a href="#'+id+'">'+t+'</a>'}).join('')
 active.after(sub);active.setAttribute('aria-expanded','false')
 }
 const show=(a,b,v)=>{a.classList.toggle('visible',v);b.setAttribute('aria-expanded',v)}
 const close=()=>{show(nav,menu,false);if(jump)show(sub,active,false)}
 menu.onclick=()=>nav.classList.contains('visible')?close():show(nav,menu,true)
 active.onclick=e=>{e.preventDefault();if(jump)show(sub,active,!sub.classList.contains('visible'));else{close();window.scrollTo(0,0)}}
 sub.onclick=close
 document.addEventListener('click',e=>{if(e.target!==this)close()})
 document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(nav.classList.contains('visible')||sub.classList.contains('visible'))){(nav.classList.contains('visible')?menu:active).focus();close()}
 if(e.target===this&&e.key.startsWith('Arrow'))e.stopImmediatePropagation()
 },true)
 matchMedia('(max-width:1180px)').addEventListener('change',close)
 }
})
