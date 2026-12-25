/* ====== FX3: marquee + cerita scroll (GSAP) + globe 3D ====== */
(function(){
var doc=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s){return doc.querySelector(s)}
var css=`
.mq{margin:-.5rem 0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mq-row{padding:.35rem 0;overflow:hidden}
.mq-track{display:flex;width:max-content;animation:mq 55s linear infinite}
.mq-row.rev .mq-track{animation-direction:reverse;animation-duration:70s}
.mq:hover .mq-track{animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}
.mq-it{margin-right:2.2rem;padding:.45rem 1.1rem;border-radius:9999px;font-size:.85rem;font-weight:700;white-space:nowrap;color:#e0f2fe;background:rgba(255,255,255,.08);border:1px solid rgba(125,211,252,.25);backdrop-filter:blur(8px)}
.mq-row.rev .mq-it{color:#bae6fd;background:rgba(56,189,248,.1)}
#story{position:relative}
.st-in{padding:1rem 0}
.st-head{text-align:center;margin-bottom:1.2rem}
.st-head span{font-size:.7rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#7dd3fc}
.st-head h2{font-size:clamp(1.6rem,4.5vw,2.8rem);font-weight:900}
.st-head h2::after{margin-left:auto;margin-right:auto}
.st-stage{display:grid;gap:1rem}
.st-p{position:relative;overflow:hidden;text-align:center;padding:1.6rem 1rem;border-radius:1.2rem;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(14px)}
.st-p .big{position:absolute;left:50%;top:50%;translate:-50% -50%;font-size:clamp(7rem,26vw,18rem);font-weight:900;line-height:1;color:transparent;-webkit-text-stroke:2px rgba(125,211,252,.28);pointer-events:none;user-select:none}
.st-p>*:not(.big){position:relative;z-index:1}
.st-p small{display:block;font-size:.75rem;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:#7dd3fc}
.st-p h3{font-size:clamp(1.8rem,5vw,3.4rem);font-weight:900;margin:.3rem 0}
.st-p p{max-width:36rem;margin:0 auto;color:#d6e4ff;font-size:clamp(.95rem,2vw,1.15rem)}
.st-bar,.st-dots{display:none}
.story-js{height:440vh}
.story-js .st-in{position:sticky;top:0;height:100vh;padding:104px 0 28px;display:flex;flex-direction:column;justify-content:center}
.story-js .st-stage{position:relative;flex:1;max-height:58vh;display:block}
.story-js .st-p{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;visibility:hidden}
.story-js .st-bar{display:block;height:4px;border-radius:4px;background:rgba(255,255,255,.12);margin:1.2rem auto 0;width:min(520px,80%);overflow:hidden}
.story-js .st-bar i{display:block;height:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#38bdf8,#a5b4fc)}
.story-js .st-dots{display:flex;justify-content:center;gap:.6rem;margin-top:.7rem}
.st-dots u{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.25);transition:background .3s,transform .3s}
.st-dots u.on{background:#38bdf8;transform:scale(1.5)}
.gl-card{padding:1rem;text-align:center;background-image:radial-gradient(circle at 50% 40%,rgba(30,64,175,.35),transparent 70%)}
.gl-t span{font-size:.7rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#7dd3fc}
.gl-t b{display:block;font-size:1.25rem;font-weight:900}
.gl-t small{display:block;color:#b6c4e0;font-size:.7rem;margin-bottom:.3rem}
#gl{display:block;margin:0 auto;cursor:grab;touch-action:pan-y}
#gl:active{cursor:grabbing}
.gl-leg{display:flex;flex-wrap:wrap;justify-content:center;gap:.4rem .9rem;font-size:.7rem;font-weight:700;margin-top:.4rem}
.gl-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:.35rem}
`;
var st=doc.createElement('style');st.textContent=css;doc.head.appendChild(st);
function lib(src){return new Promise(function(r){var s=doc.createElement('script');s.src=src;s.onload=function(){r(1)};s.onerror=function(){r(0)};doc.head.appendChild(s)})}
function E(x){return typeof esc==='function'?esc(x):String(x)}
function RR(){return typeof R!=='undefined'?R:[]}
/* ---------- 1. MARQUEE ---------- */
var mqSig='';
function marquee(){var hero=$('#hero');if(!hero||$('#mq'))return;var m=doc.createElement('section');m.id='mq';m.className='mq';m.innerHTML='<div class="mq-row"><div class="mq-track" id="mq1"></div></div><div class="mq-row rev"><div class="mq-track" id="mq2"></div></div>';hero.after(m);fill()}
function put(sel,arr){var t=$(sel);if(!t)return;var h=arr.map(function(x){return'<span class="mq-it">'+E(x)+'</span>'}).join('');t.innerHTML=h+h}
function fill(){var v=['Responsif','Edukatif','Loyal','Inovatif','Gotong Royong','Inspiratif','RELIGI Peduli','RELIGI Cerdas','RELIGI Harmoni','RELIGI Berbudaya','RELIGI Kreatif','GARDA RELIGI','SAPA RELIGI'];
var p=RR().filter(function(r){return r.kind==='partner'&&r.status==='approved'}).map(function(r){return r.data.company});
var b=p.concat(['Mitra Korporasi \u2014 Sinergi CSR','Pengusaha & Publik \u2014 Donasi Transparan','Kaum Milenial & Gen-Z \u2014 Kader & KTA Digital','Menuju Indonesia Emas 2045']);
var sig=p.join('|');if(sig===mqSig&&$('#mq1').children.length)return;mqSig=sig;put('#mq1',v);put('#mq2',b)}
setInterval(function(){if($('#mq'))fill()},4000);
/* ---------- 2. CERITA SCROLL ---------- */
function story(){var m=$('#mq');if(!m||$('#story')||typeof ROAD==='undefined')return;var s=doc.createElement('section');s.id='story';
s.innerHTML='<div class="st-in"><div class="st-head"><span>Perjalanan Gerakan</span><h2>Dari Relawan Menjadi Gerakan</h2></div><div class="st-stage">'+ROAD.map(function(x,i){var a=x[0].split(' \u2014 ');return'<div class="st-p"><b class="big">0'+(i+1)+'</b><small>'+E(a[0])+'</small><h3>'+E(a[1]||a[0])+'</h3><p>'+E(x[1])+'</p></div>'}).join('')+'</div><div class="st-bar"><i></i></div><div class="st-dots">'+ROAD.map(function(){return'<u></u>'}).join('')+'</div></div>';
m.after(s)}
async function gsapInit(){if(reduce)return;var s=$('#story');if(!s)return;var ok=await lib('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')&&await lib('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');if(!ok||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);s.classList.add('story-js');
var ps=[].slice.call(s.querySelectorAll('.st-p')),dots=[].slice.call(s.querySelectorAll('.st-dots u')),n=ps.length;
gsap.set(ps,{autoAlpha:0});
var tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top top',end:'bottom bottom',scrub:.7}});
ps.forEach(function(p,i){var t=i*3;
tl.fromTo(p,{autoAlpha:0,y:80,scale:.93},{autoAlpha:1,y:0,scale:1,duration:1,ease:'power2.out'},t)
.fromTo(p.querySelector('.big'),{xPercent:-15,rotate:-4},{xPercent:0,rotate:0,duration:2.2,ease:'none'},t)
.fromTo(p.querySelectorAll('small,h3,p'),{y:30,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,stagger:.15,ease:'power2.out'},t+.2)
.call(function(){dots.forEach(function(d,k){d.classList.toggle('on',k===i)})},null,t+.4);
if(i<n-1)tl.to(p,{autoAlpha:0,y:-80,scale:1.06,duration:1,ease:'power2.in'},t+2.2)});
tl.fromTo(s.querySelector('.st-bar i'),{scaleX:0},{scaleX:1,ease:'none',duration:n*3-1},0);
tl.to({},{duration:.8},n*3-1);
var rf=function(){ScrollTrigger.refresh()};addEventListener('load',function(){setTimeout(rf,300)});setTimeout(rf,1800);setTimeout(rf,4000);
var og=window.go;window.go=function(t){var r=og.apply(this,arguments);if(t==='home')setTimeout(rf,800);return r}}
/* ---------- 3. GLOBE 3D ---------- */
var POLY=[[[5.6,95.3],[4.2,98.2],[2,100.9],[0,103.5],[-2,106],[-4,106],[-5.9,105.8],[-5,103.5],[-2.5,101],[0,98.8],[2.5,96.7]],
[[-6,105.2],[-6,108.5],[-6.8,111],[-6.8,114.5],[-8.5,114.5],[-8.3,110.5],[-7.8,107],[-7,105.5]],
[[1.5,109.2],[4.2,117.5],[1,119],[-1,117.5],[-3.5,116.5],[-4,114.5],[-3,111],[-2.5,110],[-1,109.2]],
[[1.3,120.5],[1,124.8],[-1,123.2],[-1.5,121.5],[-3,122.5],[-5.5,122.5],[-5.5,120],[-3,119.5],[-0.5,119.8]],
[[-0.8,131],[-2,135],[-3,138],[-8.5,141],[-8.5,138],[-4,133.5],[-4,132.5]],
[[-8.3,115.2],[-8.4,119],[-8.7,123],[-10,124],[-9.8,120],[-9,116]]];
function inside(poly,la,lo){var ins=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var yi=poly[i][0],xi=poly[i][1],yj=poly[j][0],xj=poly[j][1];if(((yi>la)!==(yj>la))&&(lo<(xj-xi)*(la-yi)/(yj-yi)+xi))ins=!ins}return ins}
var DOTS=[];for(var la=-11;la<=6.5;la+=.7)for(var lo=94;lo<=142;lo+=.7){for(var k=0;k<POLY.length;k++){if(inside(POLY[k],la,lo)){DOTS.push([la,lo]);break}}}
function pr(la,lo,l0,p0){var f=la*Math.PI/180,d=(lo-l0)*Math.PI/180,cf=Math.cos(f);return[cf*Math.sin(d),Math.cos(p0)*Math.sin(f)-Math.sin(p0)*cf*Math.cos(d),Math.sin(p0)*Math.sin(f)+Math.cos(p0)*cf*Math.cos(d)]}
function globe(){var mp=$('#t-map');if(!mp||$('#gl'))return;var box=doc.createElement('div');box.className='card gl-card';box.innerHTML='<div class="gl-t"><span>Globe 3D</span><b>Sebaran Titik RELIGI</b><small>Geser untuk memutar globe</small></div><canvas id="gl"></canvas><div class="gl-leg" id="glg"></div>';mp.children[0].after(box);
var cv=$('#gl'),c=cv.getContext('2d'),S=0,dpr=1,off=0,ph=0,last=performance.now(),drag=null,pts=[],lt=0,p0=-.1;
cv.addEventListener('pointerdown',function(e){drag=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',function(e){if(drag==null)return;off-=(e.clientX-drag)*.35;drag=e.clientX});
['pointerup','pointercancel','pointerleave'].forEach(function(ev){cv.addEventListener(ev,function(){drag=null})});
function size(w){S=w;dpr=Math.min(devicePixelRatio||1,2);cv.style.width=w+'px';cv.style.height=w+'px';cv.width=w*dpr;cv.height=w*dpr}
function line(arr,R0,cx,cy,l0){c.beginPath();var pen=false;for(var i=0;i<arr.length;i++){var q=pr(arr[i][0],arr[i][1],l0,p0);if(q[2]>0){var x=cx+q[0]*R0,y=cy-q[1]*R0;if(pen)c.lineTo(x,y);else{c.moveTo(x,y);pen=true}}else pen=false}c.stroke()}
function frame(now){requestAnimationFrame(frame);if(!mp.classList.contains('on'))return;var w=Math.min(box.clientWidth-24,540);if(w<60)return;if(w!==S)size(w);var dt=now-last;last=now;if(drag==null&&!reduce)ph+=dt;
var l0=118+off+(reduce?0:Math.sin(ph/5200)*42),R0=S*.44,cx=S/2,cy=S/2;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,S,S);
var g=c.createRadialGradient(cx-R0*.3,cy-R0*.3,R0*.1,cx,cy,R0*1.05);g.addColorStop(0,'#1e40af');g.addColorStop(.6,'#0b1e5b');g.addColorStop(1,'#050d2e');c.fillStyle=g;c.beginPath();c.arc(cx,cy,R0,0,6.283);c.fill();
c.strokeStyle='rgba(125,211,252,.13)';c.lineWidth=1;
for(var a=-60;a<=60;a+=20){var ar=[];for(var o=-180;o<=180;o+=4)ar.push([a,o]);line(ar,R0,cx,cy,l0)}
for(var m2=0;m2<360;m2+=20){var br=[];for(var b=-90;b<=90;b+=4)br.push([b,m2]);line(br,R0,cx,cy,l0)}
for(var i=0;i<DOTS.length;i++){var q=pr(DOTS[i][0],DOTS[i][1],l0,p0);if(q[2]>0){c.fillStyle='rgba(125,211,252,'+(.2+.65*q[2])+')';c.fillRect(cx+q[0]*R0-1,cy-q[1]*R0-1,2,2)}}
if(now-lt>600){lt=now;pts=RR().filter(function(r){return r.status==='approved'&&r.data&&r.data.lat&&r.data.lng});var cnt={};pts.forEach(function(r){cnt[r.kind]=(cnt[r.kind]||0)+1});var gl=$('#glg');if(gl&&typeof K!=='undefined'&&typeof COL!=='undefined')gl.innerHTML=Object.keys(cnt).map(function(k){return'<span><i style="background:'+COL[k]+'"></i>'+E(K[k].tab)+' ('+cnt[k]+')</span>'}).join('')||'<span>Belum ada titik terverifikasi</span>'}
for(var j=0;j<pts.length;j++){var r=pts[j],q2=pr(+r.data.lat,+r.data.lng,l0,p0);if(q2[2]>0){var x=cx+q2[0]*R0,y=cy-q2[1]*R0,pul=(Math.sin(now/380+j)+1)/2,col=(typeof COL!=='undefined'&&COL[r.kind])||'#38bdf8';c.fillStyle=col;c.globalAlpha=.25*(1-pul);c.beginPath();c.arc(x,y,5+pul*12,0,6.283);c.fill();c.globalAlpha=1;c.beginPath();c.arc(x,y,3.6,0,6.283);c.fill();c.strokeStyle='#fff';c.lineWidth=1.2;c.stroke()}}
var rim=c.createRadialGradient(cx,cy,R0*.9,cx,cy,R0*1.08);rim.addColorStop(0,'rgba(56,189,248,0)');rim.addColorStop(.7,'rgba(56,189,248,.28)');rim.addColorStop(1,'rgba(56,189,248,0)');c.fillStyle=rim;c.beginPath();c.arc(cx,cy,R0*1.08,0,6.283);c.fill()}
requestAnimationFrame(frame)}
/* ---------- init ---------- */
marquee();story();globe();gsapInit();
})();
