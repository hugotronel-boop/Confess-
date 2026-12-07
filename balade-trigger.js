(()=>{'use strict';if(window.__stashBaladeInstalled)return;window.__stashBaladeInstalled=true;
const style=document.createElement('style');style.textContent=`
#stash-pull-hint{position:fixed;z-index:2147483000;left:50%;bottom:max(7px,env(safe-area-inset-bottom));transform:translate(-50%,0);padding:8px 15px;color:#fff;font:600 12px system-ui;letter-spacing:.5px;white-space:nowrap;opacity:0;pointer-events:none;text-shadow:0 2px 8px #000;transition:opacity .12s}
#stash-balade-overlay{position:fixed;inset:0;z-index:2147483646;background:#000;transform:translateY(100%);transition:transform .42s cubic-bezier(.2,.8,.2,1);will-change:transform}
#stash-balade-overlay.open{transform:translateY(0)}
#stash-balade-overlay iframe{width:100%;height:100%;border:0;display:block;background:#000}
.bottomnav.stash-lifting-nav,.confess-global-nav.stash-lifting-nav{will-change:translate;transition:translate 0s linear!important}
`;document.head.appendChild(style);
const hint=document.createElement('div');hint.id='stash-pull-hint';hint.textContent='↓ CONTINUE POUR EXPLORER';document.body.appendChild(hint);
const overlay=document.createElement('div');overlay.id='stash-balade-overlay';overlay.setAttribute('aria-hidden','true');document.body.appendChild(overlay);
let startY=0,pulling=false,progress=0,opened=false,navs=[];
function top(){return (window.scrollY||document.documentElement.scrollTop||0)<=0}
function getNavs(){navs=Array.from(document.querySelectorAll('.bottomnav, .confess-global-nav, .stash-threads-nav')).filter(n=>getComputedStyle(n).display!=='none')}
function paintLift(p){getNavs();const lift=Math.round(Math.min(1,p)*Math.min(window.innerHeight*.68,520));navs.forEach(n=>{n.classList.add('stash-lifting-nav');n.style.setProperty('translate','0 -'+lift+'px','important')});hint.style.opacity=String(p>.04?1:0);hint.textContent=p>.88?'LÂCHE POUR ENTRER':'Encore un peu…';hint.style.transform='translate(-50%,-'+lift+'px)'}
function resetLift(){navs.forEach(n=>{n.classList.remove('stash-lifting-nav');n.style.removeProperty('translate');n.style.removeProperty('transition')});hint.style.opacity='0';hint.style.transform='translate(-50%,0)'}
function begin(y){if(opened||!top())return;startY=y;pulling=true;progress=0}
function move(y,e){if(!pulling)return;let d=Math.max(0,y-startY);if(d>4&&e.cancelable)e.preventDefault();progress=Math.min(1,d/190);paintLift(progress)}
function finish(){if(!pulling)return;pulling=false;if(progress>=1){getNavs();navs.forEach(n=>{n.style.setProperty('transition','translate .42s cubic-bezier(.2,.8,.2,1)','important');n.style.setProperty('translate','0 -120vh','important')});hint.style.opacity='0';setTimeout(()=>{opened=true;overlay.classList.add('open');overlay.style.transform='';overlay.setAttribute('aria-hidden','false');overlay.innerHTML='<iframe title="Balade STASH" src="./balade.html" allow="fullscreen"></iframe>';document.documentElement.style.overflow='hidden';},260);}else{resetLift()}}
document.addEventListener('touchstart',e=>{if(e.touches.length===1&&top())begin(e.touches[0].clientY)},{passive:true});
document.addEventListener('touchmove',e=>{if(e.touches.length===1)move(e.touches[0].clientY,e)},{passive:false});
document.addEventListener('touchend',finish,{passive:true});document.addEventListener('touchcancel',finish,{passive:true});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)close()});
window.__stashCloseBalade=close;
function close(){opened=false;overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');overlay.innerHTML='';overlay.style.transform='translateY(100%)';document.documentElement.style.overflow='';resetLift();}
})();