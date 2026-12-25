/* ====== ANIMASI & TRANSISI v2 ====== */
(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches,doc=document,root=doc.documentElement;
var css=`
#scroll-progress{position:fixed;top:0;left:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#38bdf8,#60a5fa,#a5b4fc,#38bdf8);background-size:200% 100%;animation:shimmerBar 3s linear infinite;z-index:5000;pointer-events:none}
@keyframes shimmerBar{to{background-position:-200% 0}}
header.sticky{animation:headerDrop .7s cubic-bezier(.16,1,.3,1) both;transition:box-shadow .3s;view-transition-name:hdr}
header.sticky.is-scrolled{box-shadow:0 10px 30px -10px rgba(2,6,23,.7)}
@keyframes headerDrop{from{opacity:0;transform:translateY(-100%)}to{opacity:1;transform:none}}
main,footer{position:relative;z-index:1}
#fx{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;view-transition-name:fx}
#cur{position:fixed;left:0;top:0;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;background:radial-gradient(circle,rgba(56,189,248,.16),transparent 65%);pointer-events:none;z-index:0;will-change:transform}
.tab.on{animation:tabEnter .55s cubic-bezier(.16,1,.3,1) both}
.has-vt .tab.on{animation:none}
@keyframes tabEnter{from{opacity:0;transform:translateY(18px);filter:blur(6px)}to{opacity:1;transform:none;filter:blur(0)}}
::view-transition-old(root){animation:vtOut .35s ease both}
::view-transition-new(root){animation:vtIn .7s cubic-bezier(.16,1,.3,1) both}
@keyframes vtOut{to{opacity:0;transform:scale(.985);filter:blur(8px)}}
@keyframes vtIn{from{clip-path:circle(0% at 50% 30%);opacity:.4}to{clip-path:circle(150% at 50% 30%);opacity:1}}
.rv.card,.card{transition:opacity .7s ease var(--rv-delay,0ms),translate .7s cubic-bezier(.16,1,.3,1) var(--rv-delay,0ms),transform .25s ease,box-shadow .25s,border-color .25s}
.rv.card{opacity:0;translate:0 30px}
.rv.card.rv-in{opacity:1;translate:0 0}
.card{position:relative}
.card::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(280px circle at var(--mx,50%) var(--my,50%),rgba(125,211,252,.18),transparent 60%);opacity:0;transition:opacity .3s}
.card:hover::after{opacity:1}
.card:hover{box-shadow:0 20px 40px -14px rgba(2,8,30,.7);border-color:rgba(125,211,252,.4)}
.hero{position:relative;overflow:hidden;background-size:160% 160%;animation:heroShift 14s ease-in-out infinite alternate}
@keyframes heroShift{from{background-position:0% 50%}to{background-position:100% 50%}}
.hero>*{position:relative;z-index:1}
.hero::before,.hero::after{content:'';position:absolute;border-radius:9999px;filter:blur(60px);pointer-events:none;animation:floatBlob 9s ease-in-out infinite alternate}
.hero::before{top:-80px;right:-60px;width:300px;height:300px;background:rgba(56,189,248,.3);translate:0 calc(var(--py,0px)*-1)}
.hero::after{bottom:-90px;left:30%;width:260px;height:260px;background:rgba(99,102,241,.3);animation-duration:12s;animation-direction:alternate-reverse;translate:0 calc(var(--py,0px)*.6)}
@keyframes floatBlob{from{transform:translate(0,0) scale(1)}to{transform:translate(-28px,22px) scale(1.15)}}
.tab.on .hero>*{animation:riseIn .8s cubic-bezier(.16,1,.3,1) both}
.tab.on .hero>:nth-child(1){animation-delay:.1s}.tab.on .hero>:nth-child(2){animation-delay:.2s}.tab.on .hero>:nth-child(3){animation-delay:.5s}.tab.on .hero>:nth-child(4){animation-delay:.7s}.tab.on .hero>:nth-child(5){animation-delay:.85s}.tab.on .hero>:nth-child(6){animation-delay:1s}
@keyframes riseIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.w{display:inline-block;white-space:nowrap}
.ch{display:inline-block;opacity:0;transform:translateY(.7em) rotateX(-70deg);transform-origin:50% 100%;animation:chIn .8s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(var(--i)*32ms + 250ms)}
@keyframes chIn{to{opacity:1;transform:none}}
.hero h1{perspective:600px;text-shadow:0 0 30px rgba(125,211,252,.35)}
.tab.on h2::after{content:'';display:block;height:3px;width:0;margin-top:.4rem;border-radius:3px;background:linear-gradient(90deg,#38bdf8,transparent);animation:uline .9s .35s forwards}
@keyframes uline{to{width:90px}}
button:not(:disabled){transition:transform .18s cubic-bezier(.16,1,.3,1),box-shadow .2s,background-color .2s,opacity .2s}
button:not(:disabled):hover{transform:translateY(-1px)}
button:not(:disabled):active{transform:scale(.97)}
.btn:hover{box-shadow:0 8px 24px -6px rgba(59,130,246,.75)}
#nav button{position:relative}
#nav button::after{content:'';position:absolute;left:20%;right:20%;bottom:0;height:2px;border-radius:2px;background:#38bdf8;transform:scaleX(0);transition:transform .3s}
#nav button:hover::after{transform:scaleX(1)}
.ripple-host{position:relative;overflow:hidden}
.ripple-dot{position:absolute;border-radius:9999px;pointer-events:none;background:rgba(255,255,255,.4);transform:scale(0);animation:rippleOut .6s ease-out forwards}
@keyframes rippleOut{to{transform:scale(1);opacity:0}}
#toast>div{animation:toastIn .45s cubic-bezier(.16,1,.3,1) both}
@keyframes toastIn{from{opacity:0;transform:translateX(28px) scale(.96)}to{opacity:1;transform:none}}
#adm:not(.hidden),#cm:not(.hidden),#pk:not(.hidden){animation:fadeOnly .25s both}
#adm:not(.hidden)>div,#cm:not(.hidden)>div,#pk:not(.hidden)>div{animation:modalPop .45s cubic-bezier(.16,1,.3,1) both}
@keyframes fadeOnly{from{opacity:0}to{opacity:1}}
@keyframes modalPop{from{opacity:0;transform:translateY(22px) scale(.96)}to{opacity:1;transform:none}}
.anim-pop-in{animation:modalPop .4s cubic-bezier(.16,1,.3,1) both}
#kta1>div{position:relative;overflow:hidden}
#kta1>div::after{content:'';position:absolute;top:-50%;left:-70%;width:40%;height:200%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);transform:rotate(25deg);animation:holo 5s ease-in-out infinite;pointer-events:none}
@keyframes holo{0%,60%{left:-70%}100%{left:130%}}
#splash{position:fixed;inset:0;z-index:9000;background:radial-gradient(circle at 50% 40%,#1e40af,#0a1128 70%);display:flex;align-items:center;justify-content:center;clip-path:circle(150% at 50% 50%);transition:clip-path .9s cubic-bezier(.76,0,.24,1)}
#splash.out{clip-path:circle(0% at 50% 50%)}
.sp-in{text-align:center;color:#fff}
.sp-ring{width:84px;height:84px;margin:0 auto 18px;border-radius:50%;border:3px solid rgba(125,211,252,.25);border-top-color:#38bdf8;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.sp-in b{display:block;font-size:2.4rem;font-weight:900;letter-spacing:.1em;animation:spTrack 1.4s cubic-bezier(.16,1,.3,1) both}
@keyframes spTrack{from{letter-spacing:.6em;opacity:0}to{letter-spacing:.1em;opacity:1}}
.sp-in small{display:block;margin-top:6px;color:#bae6fd;font-size:.75rem;letter-spacing:.08em}
.sp-in i{display:block;width:180px;height:3px;margin:18px auto 0;border-radius:3px;background:rgba(255,255,255,.15);overflow:hidden;position:relative}
.sp-in i::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#38bdf8,#a5b4fc);transform:translateX(-100%);animation:spBar 1.3s ease forwards}
@keyframes spBar{to{transform:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.rv.card{opacity:1!important;translate:0 0!important}#fx,#cur,#splash{display:none!important}}
`;
var st=doc.createElement('style');st.textContent=css;doc.head.appendChild(st);root.style.scrollBehavior='smooth';
/* splash sekali per sesi */
try{if(!reduce&&!sessionStorage.getItem('sp')){sessionStorage.setItem('sp','1');var sp=doc.createElement('div');sp.id='splash';sp.innerHTML='<div class="sp-in"><div class="sp-ring"></div><b>RELIGI</b><small>Relawan Inspirasi Generasi Indonesia</small><i></i></div>';doc.body.appendChild(sp);setTimeout(function(){sp.classList.add('out');setTimeout(function(){sp.remove()},950)},1500)}}catch(e){}
/* progress + header + parallax */
var bar=doc.createElement('div');bar.id='scroll-progress';doc.body.appendChild(bar);var tk=false;
function onScroll(){if(tk)return;tk=true;requestAnimationFrame(function(){var h=root,mx=h.scrollHeight-h.clientHeight;bar.style.transform='scaleX('+(mx>0?Math.min(1,h.scrollTop/mx):0)+')';var hd=doc.querySelector('header.sticky');if(hd)hd.classList.toggle('is-scrolled',h.scrollTop>8);var hr=doc.getElementById('hero');if(hr&&!reduce)hr.style.setProperty('--py',Math.min(h.scrollTop*.18,120)+'px');tk=false})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* partikel interaktif */
var m={x:-999,y:-999};
if(!reduce){var cv=doc.createElement('canvas');cv.id='fx';doc.body.prepend(cv);var c=cv.getContext('2d'),W,H,P=[],run=true;
function rs(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);P=Array.from({length:Math.min(80,Math.floor(W*H/20000))},function(){return{x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6}})}
rs();addEventListener('resize',rs);doc.addEventListener('visibilitychange',function(){run=!doc.hidden;if(run)loop()});
function loop(){if(!run)return;c.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;var dx=p.x-m.x,dy=p.y-m.y,dd=dx*dx+dy*dy;if(dd<16000){p.x+=dx*.004;p.y+=dy*.004}c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fillStyle='rgba(125,211,252,.65)';c.fill();for(var j=i+1;j<P.length;j++){var q=P[j],ex=p.x-q.x,ey=p.y-q.y,e=ex*ex+ey*ey;if(e<14000){c.strokeStyle='rgba(96,165,250,'+(.22*(1-e/14000))+')';c.lineWidth=.8;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke()}}}requestAnimationFrame(loop)}loop()}
/* cahaya kursor */
var cur=null,cx=0,cy=0;
if(fine&&!reduce){cur=doc.createElement('div');cur.id='cur';doc.body.prepend(cur);(function f(){cx+=(m.x-cx)*.12;cy+=(m.y-cy)*.12;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(f)})()}
/* reveal kartu */
var io=('IntersectionObserver' in window&&!reduce)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rv-in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'}):null;
function prep(panel){if(!panel)return;if(io){var i=0;panel.querySelectorAll('.card').forEach(function(c){if(c.classList.contains('rv-done'))return;c.classList.add('rv','rv-done');c.classList.remove('rv-in');c.style.setProperty('--rv-delay',Math.min(i,6)*70+'ms');i++;io.observe(c)});setTimeout(function(){panel.querySelectorAll('.rv:not(.rv-in)').forEach(function(c){var r=c.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)c.classList.add('rv-in')})},900)}
if(panel.id==='t-home'){splitHero();countUp()}}
/* judul hero per huruf */
function splitHero(){if(reduce||doc.body.classList.contains('edit'))return;var h=doc.querySelector('#hero h1');if(!h)return;var t=h.textContent.trim(),i=0;h.innerHTML=t.split(' ').map(function(w){return'<span class="w">'+w.split('').map(function(ch){return'<span class="ch" style="--i:'+(i++)+'">'+ch+'</span>'}).join('')+'</span>'}).join(' ')}
/* hitung naik angka statistik */
var counted=false;
function countUp(){if(counted||reduce)return;var els=[].slice.call(doc.querySelectorAll('#hx .text-3xl'));if(!els.length||!('IntersectionObserver' in window))return;counted=true;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);var el=e.target,tx=el.textContent,mt=tx.match(/[\d.,]+/);if(!mt)return;var raw=mt[0],dec=(raw.split(',')[1]||'').length,val=parseFloat(raw.replace(/\./g,'').replace(',','.')),from=val>1000?val-90:0,t0=performance.now();(function s(n){var p=Math.min(1,(n-t0)/1400),ease=1-Math.pow(1-p,3),v=from+(val-from)*ease;el.textContent=tx.replace(raw,v.toLocaleString('id-ID',{minimumFractionDigits:dec,maximumFractionDigits:dec,useGrouping:val<=1000}));if(p<1)requestAnimationFrame(s)})(t0)})},{threshold:.6});els.forEach(function(e){o.observe(e)})}
/* transisi antar tab (View Transitions) */
if(typeof window.go==='function'){var orig=window.go,vt=!!doc.startViewTransition&&!reduce;if(vt)root.classList.add('has-vt');window.go=function(t){var a=arguments,r;if(vt){try{doc.startViewTransition(function(){r=orig.apply(null,a);prep(doc.getElementById('t-'+t))});return r}catch(e){}}r=orig.apply(this,a);prep(doc.getElementById('t-'+t));return r}}
setTimeout(function(){prep(doc.querySelector('.tab.on'))},reduce?0:(sessionStorage.getItem('sp')&&doc.getElementById('splash')?1700:50));
/* kartu: spotlight + tilt, tombol hero magnetik, ripple */
doc.addEventListener('pointermove',function(e){m.x=e.clientX;m.y=e.clientY;if(reduce)return;var cd=e.target.closest&&e.target.closest('.card');if(cd){var r=cd.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;cd.style.setProperty('--mx',x+'px');cd.style.setProperty('--my',y+'px');if(fine&&r.height<380&&r.width<560&&!cd.closest('#adm,#cm,#pk')){cd.style.transform='perspective(900px) rotateX('+(((y/r.height)-.5)*-6)+'deg) rotateY('+(((x/r.width)-.5)*6)+'deg) translateZ(0)'}}
var b=e.target.closest&&e.target.closest('#hero .btn,#hero .btn2');if(b&&fine){var q=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-q.left-q.width/2)*.18)+'px,'+((e.clientY-q.top-q.height/2)*.28)+'px)'}},{passive:true});
doc.addEventListener('pointerout',function(e){var cd=e.target.closest&&e.target.closest('.card');if(cd&&!cd.contains(e.relatedTarget))cd.style.transform='';var b=e.target.closest&&e.target.closest('#hero .btn,#hero .btn2');if(b&&!b.contains(e.relatedTarget))b.style.transform=''});
if(!reduce)doc.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||b.closest('#nav'))return;if(getComputedStyle(b).position==='static')b.style.position='relative';b.classList.add('ripple-host');var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,dot=doc.createElement('span');dot.className='ripple-dot';dot.style.width=dot.style.height=d+'px';dot.style.left=(e.clientX-r.left-d/2)+'px';dot.style.top=(e.clientY-r.top-d/2)+'px';b.appendChild(dot);setTimeout(function(){dot.remove()},650)},{passive:true});
new MutationObserver(function(ms){ms.forEach(function(mu){var el=mu.target;if(mu.attributeName==='class'&&/^(a-login|a-work|cm-login|cm-work)$/.test(el.id)&&mu.oldValue&&/\bhidden\b/.test(mu.oldValue)&&!el.classList.contains('hidden')){el.classList.remove('anim-pop-in');void el.offsetWidth;el.classList.add('anim-pop-in')}})}).observe(doc.body,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
})();
