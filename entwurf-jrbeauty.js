const $=id=>document.getElementById(id);
const hdr=$('hdr'),spur=$('spur');
const lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
if(spur){const woerter=['Anti-Aging-Kuren','Microneedling','LED-Licht','Exklusive Pflege','LPG','Vaterstetten'];
const bl=['bilder/jr-12-liege-warm.jpg','bilder/jr-07-studioraum-warm.jpg','bilder/jr-02-spiegel-warm.jpg'];let html='';for(let r=0;r<4;r++)woerter.forEach((w,i)=>{html+='<span class="'+(i%2?'hohl':'')+'">'+w+'</span>'+(i%2?'<span class="s">✦</span>':'<img class="bildchen" src="'+bl[(i/2+r)%3]+'" alt="">')});spur.innerHTML=html;}
const HV=new URLSearchParams(location.search).get('hero')||'d';
function rahmenStart(st){const w=innerWidth,h=st.clientHeight,hh=w<=820?68:92;if(HV==='b')return rahmenZiel(st);if(HV==='d'&&w<=820)return rahmenZiel(st);if(HV==='d'&&w>820)return {l:w*.5+12,t:hh+40,r:28,b:40};if(HV==='c'&&w>820)return {l:w*.22,t:hh+50,r:w*.22,b:50};return {l:w*.05,t:hh+20,r:w*.05,b:w<=820?h*.05:28}}
function rahmenZiel(st){const w=innerWidth,h=st.clientHeight,handy=w<=820,hh=handy?68:92;if(HV==='d'&&!handy)return rahmenStart(st);return handy?{l:w*.05,t:hh+14,r:w*.05,b:h*.46}:{l:w*.5+28,t:hh+30,r:w*.05,b:36}}
function tick(){
  const y=scrollY;
  if(!document.body.classList.contains('unterseite'))hdr.classList.toggle('weiss',y>20);
  document.querySelectorAll('.hwrap').forEach(w=>{
    const st=w.firstElementChild,v=st.querySelector('.vid'),t=st.querySelector('.txt');
    const max=w.offsetHeight-st.clientHeight,p=max>0?Math.min(1,Math.max(0,(y-w.offsetTop)/(max*.6))):0;
    const e=ease(p),a=rahmenStart(st),z=rahmenZiel(st);
    v.style.left=lerp(a.l,z.l,e)+'px';v.style.top=lerp(a.t,z.t,e)+'px';v.style.right=lerp(a.r,z.r,e)+'px';v.style.bottom=lerp(a.b,z.b,e)+'px';v.style.borderRadius='14px';
    t.style.opacity=(HV==='b'||HV==='d')?1:Math.min(1,Math.max(0,(p-.6)/.35));st.classList.toggle('gerahmt',HV==='d'?st.classList.contains('auf'):HV==='b'?p>=.12:p>=.98);
  });
  if(spur)spur.style.transform='translateX('+(-(y*.35)%(spur.scrollWidth/2))+'px)';
}
if(HV==='d'){const auf=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('auf');auf.unobserve(e.target);tick()}}),{threshold:.35});
  document.querySelectorAll('.h1stick').forEach(st=>auf.observe(st));}
addEventListener('scroll',()=>requestAnimationFrame(tick),{passive:true});
function stapelTop(){document.querySelectorAll('.stapel').forEach(el=>{el.style.top=innerWidth<=820?'':Math.min(0,innerHeight-el.offsetHeight)+'px'})}
addEventListener('resize',()=>{stapelTop();tick()});stapelTop();tick();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('da');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rein').forEach(el=>io.observe(el));
const fb=$('folgebild');
if(fb){document.querySelectorAll('.eintrag').forEach(e=>{e.addEventListener('mouseenter',()=>{fb.src=e.dataset.bild;fb.classList.add('an')});e.addEventListener('mouseleave',()=>fb.classList.remove('an'))});
addEventListener('mousemove',ev=>{fb.style.left=ev.clientX+'px';fb.style.top=ev.clientY+'px'});}
const oeff=$('erlebnis'),fen=$('fenster'),otx=$('oeffnenTxt'),zitat=$('zitat');let zw=[];
if(zitat){zitat.innerHTML=zitat.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ');zw=[...zitat.querySelectorAll('span')];}
function wow(){
  if(oeff){const r=oeff.getBoundingClientRect(),ueb=oeff.nextElementSibling&&oeff.nextElementSibling.classList&&oeff.nextElementSibling.classList.contains("drueber")?innerHeight:0,pp=Math.min(1,Math.max(0,-r.top/(oeff.offsetHeight-innerHeight-ueb))),e=pp<.7?ease(pp/.7):1;
  fen.style.clipPath='inset('+lerp(22,0,e)+'% '+lerp(34,0,e)+'% '+lerp(22,0,e)+'% '+lerp(34,0,e)+'% round '+lerp(14,0,e)+'px)';
  fen.firstElementChild.style.transform='scale('+lerp(1.15,1,e)+')';otx.classList.toggle('da',e>.85);}
  if(zitat){const zr=zitat.getBoundingClientRect(),zp=Math.min(1,Math.max(0,(innerHeight*.85-zr.top)/(zr.height+innerHeight*.35)));zw.forEach((s,i)=>s.classList.toggle('da',i/zw.length<zp));}
}
addEventListener('scroll',()=>requestAnimationFrame(wow),{passive:true});wow();
const bu=$('buehne'),kg=$('karteG');
if(bu){bu.addEventListener('mousemove',ev=>{const b=bu.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width-.5,y=(ev.clientY-b.top)/b.height-.5;kg.style.transform='rotateX('+(-y*16)+'deg) rotateY('+(x*22)+'deg)'});bu.addEventListener('mouseleave',()=>kg.style.transform='');}

document.querySelectorAll('.h1stick video').forEach(v=>{const s=()=>{v.playbackRate=0.5};s();v.addEventListener('loadedmetadata',s);v.addEventListener('play',s)});

document.querySelectorAll('.faelle').forEach(s=>{const f=[...s.querySelectorAll('.fall')];let i=0;const zeig=n=>{i=(n+f.length)%f.length;f.forEach((x,k)=>x.classList.toggle('aktiv',k===i))};
s.querySelector('.zur').addEventListener('click',()=>zeig(i-1));s.querySelector('.vor').addEventListener('click',()=>zeig(i+1));});

function heroLinien(){
  document.querySelectorAll('.h1stick').forEach(h=>{
    const t=h.querySelector('.txt'),u=h.querySelector('.unten'),g=u&&u.querySelector('.line'),l=h.querySelector('.hl'),h1=t&&t.querySelector('h1');
    if(!t||!u||!g||!l||!h1)return;
    h1.style.fontSize='';l.style.top='';u.style.top='';
    if(innerWidth<821)return;
    const gold=()=>t.offsetTop+u.offsetTop+g.offsetTop, unterkante=()=>t.offsetTop+h1.offsetTop+h1.offsetHeight;
    
    h.style.removeProperty('height');u.style.removeProperty('bottom');
    if(gold()-14<unterkante()+24){const neu=u.offsetTop+(unterkante()+24)-(gold()-14);u.style.setProperty('top',neu+'px','important');u.style.setProperty('bottom','auto','important');
      
      const bt=u.querySelector('.btn'),unten=bt?Math.ceil(bt.getBoundingClientRect().bottom-h.getBoundingClientRect().top)+parseFloat(getComputedStyle(h.querySelector('.vid')).bottom||0):0;
      if(unten>h.clientHeight)h.style.setProperty('height',unten+'px','important');}
    l.style.top=(gold()-14)+'px';
  });
}
heroLinien();addEventListener('resize',heroLinien);addEventListener('load',heroLinien);if(document.fonts)document.fonts.ready.then(heroLinien);


(function(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),l=[];let n;while(n=w.nextNode())if(n.nodeValue.includes('&')&&/Playfair/.test(getComputedStyle(n.parentElement).fontFamily))l.push(n);
l.forEach(n=>{const s=document.createElement('span');s.innerHTML=n.nodeValue.replace(/&/g,'\u0000').replace(/[<>]/g,'').split('\u0000').map(t=>t).join('<span class="amp">&amp;</span>');n.replaceWith(...s.childNodes);});})();


(function(){const s=document.querySelector('.ausschnitt');if(!s)return;const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const zeilen=[...s.querySelectorAll('.as-zeile')],offen=[...s.querySelectorAll('.as-blk.offen')],da=[...s.querySelectorAll('.as-blk.da')],hier=s.querySelector('.as-hier');
 function lauf(){const r=s.querySelector('.as-lauf').getBoundingClientRect(),ges=r.height-innerHeight;
  const k=red?1:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*1.05)));s.style.setProperty('--k',(1-Math.pow(1-k,3)).toFixed(3));
  const p=red?1:Math.max(0,Math.min(1,(-r.top/ges-.08)/.8));const n=zeilen.length,j=Math.min(n,Math.floor(p*(n+.6)));
  zeilen.forEach((z,i)=>z.classList.toggle('an',i<j));offen.forEach((b,i)=>b.classList.toggle('an',i<j));
  if(hier){const ziel=j?offen[j-1]:da[da.length-1];if(ziel)hier.style.top=(ziel.offsetTop+ziel.offsetHeight/2-7)+'px'}}
 addEventListener('scroll',lauf,{passive:true});addEventListener('resize',lauf);lauf()})();

(()=>{const gs=[...document.querySelectorAll('.gruppe')];if(!gs.length)return;
 const cap=el=>{const cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),lh=cs.lineHeight==='normal'?fs*1.2:parseFloat(cs.lineHeight);return (lh-0.708*fs)/2};
 const ot=(el,s)=>{let y=0;while(el&&el!==s){y+=el.offsetTop;el=el.offsetParent}return y};
 const richte=()=>gs.forEach(s=>{const l=s.querySelector('.l'),nb=l&&l.querySelector('b'),h=s.querySelector('.beh h3');if(!nb||!h)return;
  l.style.paddingTop='';if(innerWidth<=820)return;
  for(let i=0;i<2;i++){const d=(ot(h,s)+cap(h))-(ot(nb,s)+cap(nb));l.style.paddingTop=Math.max(20,parseFloat(getComputedStyle(l).paddingTop)+d)+'px'}});
 addEventListener('resize',richte);addEventListener('load',richte);document.fonts&&document.fonts.ready.then(richte);richte()})();
(()=>{document.querySelectorAll('.beh').forEach(b=>{if(!b.querySelector('.mehr-inhalt'))return;
 const a=document.createElement('a');a.className='zu-termin';a.href='#termin';a.textContent='Termin anfragen';b.appendChild(a);
 b.setAttribute('role','button');b.setAttribute('aria-expanded','false');b.tabIndex=0;
 const um=()=>{const o=b.classList.toggle('offen');b.setAttribute('aria-expanded',o);setTimeout(()=>dispatchEvent(new Event('resize')),520)};
 b.addEventListener('click',e=>{if(e.target.closest('a'))return;um()});b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();um()}})});
 document.querySelectorAll('.gruppe .l > p').forEach(p=>{if(p.nextElementSibling&&p.nextElementSibling.classList.contains('gruppe-hinweis'))return;const h=document.createElement('div');h.className='gruppe-hinweis';h.textContent='Für Details auf + klicken';p.after(h)})})();


(function(){var v=document.querySelectorAll('.vorhang');if(!v.length||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.intersectionRatio>=.35)e.target.classList.add('auf');else if(e.intersectionRatio===0)e.target.classList.remove('auf')})},{threshold:[0,.35]});
v.forEach(function(x){io.observe(x)})})();
