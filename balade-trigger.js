(()=>{'use strict';if(window.__stashBaladeInstalled)return;window.__stashBaladeInstalled=true;
const style=document.createElement('style');style.textContent=`
#stash-pull-hint{position:fixed;z-index:2147483000;left:50%;top:0;transform:translate(-50%,-110%);padding:9px 18px;border:1px solid #ffffff25;border-radius:0 0 18px 18px;background:#09090bf2;color:#fff;font:600 12px system-ui;letter-spacing:1px;opacity:0;transition:opacity .15s;pointer-events:none}
#stash-balade-overlay{position:fixed;inset:0;z-index:2147483646;background:#000;transform:translateY(100%);transition:transform .42s cubic-bezier(.2,.8,.2,1);will-change:transform}
#stash-balade-overlay.open{transform:translateY(0)}
#stash-balade-overlay iframe{width:100%;height:100%;border:0;display:block;background:#000}
`;document.head.appendChild(style);
const hint=document.createElement('div');hint.id='stash-pull-hint';hint.textContent='↓ CONTINUE POUR EXPLORER';document.body.appendChild(hint);
const overlay=document.createElement('div');overlay.id='stash-balade-overlay';overlay.setAttribute('aria-hidden','true');document.body.appendChild(overlay);
let startY=0,pulling=false,progress=0,opened=false;
function top(){return (window.scrollY||document.documentElement.scrollTop||0)<=0}
function begin(y){if(opened||!top())return;startY=y;pulling=true;progress=0}
function move(y,e){if(!pulling)return;let d=Math.max(0,y-startY);if(d>4&&e.cancelable)e.preventDefault();progress=Math.min(1,d/155);hint.style.opacity=String(Math.min(1,progress*1.6));overlay.style.transition='none';overlay.style.transform='translateY('+((1-progress)*100)+'%)';}
function finish(){if(!pulling)return;pulling=false;hint.style.opacity='0';overlay.style.transition='';if(progress>=1){opened=true;overlay.classList.add('open');overlay.style.transform='';overlay.setAttribute('aria-hidden','false');overlay.innerHTML='<iframe title="Balade STASH" src="./balade.html" allow="fullscreen"></iframe>';document.documentElement.style.overflow='hidden';}else{overlay.style.transform='translateY(100%)';}}
document.addEventListener('touchstart',e=>{if(e.touches.length===1&&top())begin(e.touches[0].clientY)},{passive:true});
document.addEventListener('touchmove',e=>{if(e.touches.length===1)move(e.touches[0].clientY,e)},{passive:false});
document.addEventListener('touchend',finish,{passive:true});document.addEventListener('touchcancel',finish,{passive:true});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)close()});
window.__stashCloseBalade=close;
function close(){opened=false;overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');overlay.innerHTML='';overlay.style.transform='translateY(100%)';document.documentElement.style.overflow='';}
})();