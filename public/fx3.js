/* ====== FX3: marquee + cerita scroll (GSAP) + globe 3D peta nyata ====== */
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
.gl-card{padding:1rem;text-align:center;background-image:radial-gradient(circle at 50% 40%,rgba(30,64,175,.35),transparent 70%);position:relative}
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

/* ---------- 3. GLOBE 3D DENGAN PETA BUMI NYATA (D3 + TOPOJSON) ---------- */
async function globe(){
  var mp=$('#t-map');if(!mp||$('#gl'))return;
  var box=doc.createElement('div');box.className='card gl-card';
  box.innerHTML='<div class="gl-t"><span>Globe 3D</span><b>Sebaran Titik RELIGI</b><small>Geser untuk memutar globe • Peta dunia & Indonesia nyata</small></div><canvas id="gl"></canvas><div class="gl-leg" id="glg"></div>';
  mp.children[0].after(box);

  var cv=$('#gl'),c=cv.getContext('2d'),S=0,dpr=1;
  var rotLon=-118,rotLat=6,last=performance.now(),drag=null,pts=[],lt=0;
  var countries=null,proj=null,path=null;

  // Muat D3 & TopoJSON untuk menggambar peta bumi nyata di dalam globe 3D
  var okD3=await lib('https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js');
  var okTopo=await lib('https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js');
  if(okD3&&okTopo&&window.d3&&window.topojson){
    try{
      var world=await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(function(r){return r.json()});
      countries=topojson.feature(world,world.objects.countries);
      proj=d3.geoOrthographic().clipAngle(90);
      path=d3.geoPath(proj,c);
    }catch(e){}
  }

  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointermove',function(e){
    if(!drag)return;
    var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    rotLon+=dx*0.35;
    rotLat=Math.max(-65,Math.min(65,rotLat-dy*0.25));
    drag={x:e.clientX,y:e.clientY};
  });
  ['pointerup','pointercancel','pointerleave'].forEach(function(ev){cv.addEventListener(ev,function(){drag=null})});

  function size(w){
    S=w;dpr=Math.min(devicePixelRatio||1,2);
    cv.style.width=w+'px';cv.style.height=w+'px';
    cv.width=w*dpr;cv.height=w*dpr;
  }

  function frame(now){
    requestAnimationFrame(frame);
    if(!mp.classList.contains('on'))return;
    var w=Math.min(box.clientWidth-24,540);if(w<60)return;
    if(w!==S)size(w);
    var dt=now-last;last=now;
    if(!drag&&!reduce){rotLon+=dt*0.008}

    var R0=S*0.44,cx=S/2,cy=S/2;
    c.setTransform(dpr,0,0,dpr,0,0);
    c.clearRect(0,0,S,S);

    // Bola lautan globe 3D
    var g=c.createRadialGradient(cx-R0*0.3,cy-R0*0.3,R0*0.1,cx,cy,R0*1.05);
    g.addColorStop(0,'#1e40af');g.addColorStop(0.6,'#0b1e5b');g.addColorStop(1,'#050d2e');
    c.fillStyle=g;c.beginPath();c.arc(cx,cy,R0,0,6.283);c.fill();

    if(proj&&path&&countries){
      proj.translate([cx,cy]).scale(R0).rotate([rotLon,rotLat,0]);

      // Garis lintang & bujur (graticule)
      c.beginPath();path(d3.geoGraticule10());
      c.strokeStyle='rgba(125,211,252,0.12)';c.lineWidth=0.7;c.stroke();

      // Peta daratan dunia nyata
      c.beginPath();path(countries);
      c.fillStyle='rgba(56,189,248,0.22)';c.fill();
      c.strokeStyle='rgba(125,211,252,0.55)';c.lineWidth=0.8;c.stroke();
    }

    // Ambil titik lokasi sebaran nyata dari data terverifikasi
    if(now-lt>600){
      lt=now;
      pts=RR().filter(function(r){return r.status==='approved'&&r.data&&r.data.lat&&r.data.lng});
      var cnt={};pts.forEach(function(r){cnt[r.kind]=(cnt[r.kind]||0)+1});
      var gl=$('#glg');
      if(gl&&typeof K!=='undefined'&&typeof COL!=='undefined'){
        gl.innerHTML=Object.keys(cnt).map(function(k){return'<span><i style="background:'+COL[k]+'"></i>'+E(K[k].tab)+' ('+cnt[k]+')</span>'}).join('')||'<span>Belum ada titik terverifikasi</span>';
      }
    }

    // Gambar titik sebaran nyata di atas peta bumi globe 3D
    if(proj){
      var center=[-rotLon,-rotLat];
      for(var j=0;j<pts.length;j++){
        var r=pts[j],ll=[+r.data.lng,+r.data.lat];
        if(d3.geoDistance(ll,center)<Math.PI/2){
          var pxy=proj(ll);
          if(pxy){
            var pul=(Math.sin(now/380+j)+1)/2;
            var col=(typeof COL!=='undefined'&&COL[r.kind])||'#38bdf8';
            c.fillStyle=col;
            c.globalAlpha=0.3*(1-pul);
            c.beginPath();c.arc(pxy[0],pxy[1],5+pul*12,0,6.283);c.fill();
            c.globalAlpha=1;
            c.beginPath();c.arc(pxy[0],pxy[1],4,0,6.283);c.fill();
            c.strokeStyle='#fff';c.lineWidth=1.3;c.stroke();
          }
        }
      }
    }

    // Efek cahaya atmosfer tepi globe
    var rim=c.createRadialGradient(cx,cy,R0*0.9,cx,cy,R0*1.08);
    rim.addColorStop(0,'rgba(56,189,248,0)');
    rim.addColorStop(0.7,'rgba(56,189,248,0.28)');
    rim.addColorStop(1,'rgba(56,189,248,0)');
    c.fillStyle=rim;c.beginPath();c.arc(cx,cy,R0*1.08,0,6.283);c.fill();
  }
  requestAnimationFrame(frame);
}

/* ---------- init ---------- */
marquee();story();globe();gsapInit();
})();
