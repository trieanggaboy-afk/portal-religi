const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID');
let who=null,COORDS=[],S={},R=[],admin=false,map,lg,modKind='member',editing=false;
const COL={aid:'#06b6d4',member:'#0f766e',complaint:'#d97706',donation:'#0284c7',partner:'#7c3aed',report:'#dc2626',news:'#0ea5e9',market:'#10b981',tv:'#ef4444'};
const K={
member:{tab:'Gabung Kader',e:'Kaderisasi & Keanggotaan Resmi',g:'Koordinat GPS Domisili / Simpul',h:'Pendaftaran Kader / Pengurus & KTA Digital',d:'Isi data diri Anda untuk menerbitkan Kartu Tanda Anggota (KTA) Digital RELIGI dan sinkronisasi ke database nasional.',l:'Direktori Kader Terverifikasi',f:[['name','Nama Lengkap (Sesuai KTP)'],['role','Peran / Jabatan','s',['Kader Relawan','Koordinator Simpul Desa/Kelurahan','Pengurus Daerah (Kab/Kota)','Pengurus Wilayah (Provinsi)','Pengurus Pusat','Anggota GARDA RELIGI','Anggota SAPA RELIGI']],['level','Jenjang Kaderisasi','s',['Kader Pratama (Relawan Pemula)','Kader Madya (Penggerak Simpul)','Kader Utama (Pemimpin Muda)']],['institution','Instansi / Kampus / Komunitas'],['province','Provinsi'],['city','Kabupaten / Kota'],['phone','No. WhatsApp Aktif','tel']],t:r=>r.data.name,s:r=>`${r.code} • ${r.data.role} • ${r.data.city}, ${r.data.province}`},
aid:{tab:'Layanan Kader',e:'Ekosistem Keanggotaan',ng:1,h:'Layanan & Dukungan Kader RELIGI',d:'Ajukan dukungan program simpul, pendampingan usaha/pendidikan, atau verifikasi keaktifan kader. Layanan ini khusus kader yang sudah terdaftar dan terverifikasi: masukkan No. KTA dan No. WhatsApp yang digunakan saat pendaftaran.',l:'Riwayat Pengajuan Layanan',f:[['kta','Nomor KTA Kader (wajib, sudah terverifikasi)'],['phone','No. WhatsApp yang Didaftarkan (verifikasi kader)','tel'],['type','Jenis Layanan','s',['Beasiswa Kuliah (RELIGI Cerdas)','Bedah Rumah / Rutilahu (RELIGI Peduli)','Dukungan Modul & Sarana Rumah Belajar','Inkubasi & Pendampingan UMKM Pemuda','Koordinasi Aksi Sosial & Tanggap Darurat (GARDA)','Perlindungan Perempuan, Anak & Keluarga (SAPA)']],['region','Wilayah Simpul / Desa'],['desc','Uraian Kebutuhan / Rencana Aksi','ta']],t:r=>`${r.data.type} — ${r.data.name}`,s:r=>`${r.data.region} • ${r.data.desc}`},
complaint:{tab:'Pengaduan Warga',e:'Kanal Aspirasi & Respons Lapangan',g:'Koordinat GPS Lokasi Kejadian',h:'Form Layanan Pengaduan Warga',d:'Setiap laporan warga akan tercatat dan terintegrasi ke Peta Sebaran GPS untuk ditindaklanjuti simpul/koordinator. Nomor telepon hanya dapat dilihat oleh admin dan koordinator.',l:'Daftar Pengaduan Warga Terpantau',f:[['name','Nama Pelapor'],['phone','No. Telepon / WhatsApp yang Bisa Dihubungi','tel'],['category','Bidang / Kategori Aduan','s',['Sosial & Hunian Layak (RELIGI Peduli)','Pendidikan & Akses Belajar (RELIGI Cerdas)','Kerukunan & Anti-Hoaks (RELIGI Harmoni)','Perlindungan Perempuan & Anak (SAPA)','Kedaruratan Lapangan (GARDA)']],['location','Lokasi / Desa / Kecamatan'],['desc','Rincian Pengaduan','ta']],t:r=>`[${r.data.category}] ${r.data.name} — ${r.data.location}`,s:r=>r.data.desc},
donation:{tab:'Donasi Publik',e:'Filantropi & Solidaritas Publik',g:'Koordinat GPS Donatur (Terhubung ke Peta Sebaran)',h:'Donasi Publik & Kuitansi Digital',d:'Satu rekening resmi, transparan, dan terintegrasi ke papan kebaikan serta peta sebaran donatur.',l:'Papan Kebaikan & Doa Donatur',f:[['donor','Nama Donatur'],['amount','Nominal Donasi (Rp)','number'],['program','Program Tujuan','s',['RELIGI Peduli (Bedah Rumah & Dapur Rakyat)','RELIGI Cerdas (Beasiswa & Rumah Belajar)','RELIGI Harmoni (Kemah Kebangsaan & Moderasi)','RELIGI Berbudaya & Kreatif (UMKM & Desa)']],['location','Asal Kota / Wilayah Donatur'],['message','Pesan / Doa Kebaikan','o']],t:r=>`${r.data.donor} — ${rp(r.data.amount)}`,s:r=>`${r.data.program} • ${r.data.location} (${r.code}) — "${r.data.message||'Semoga berkah dan bermanfaat.'}"`},
partner:{tab:'Kemitraan CSR',e:'Registrasi Mitra Strategis',g:'Koordinat GPS Wilayah / Lokasi CSR',nl:1,h:'Pendaftaran Mitra Perusahaan CSR',d:'Data perusahaan dan lokasi wilayah sasaran CSR akan langsung terhubung ke database dan Peta Sebaran RELIGI.',l:'Mitra Perusahaan CSR Terdaftar',f:[['company','Nama Perusahaan / Lembaga'],['sector','Sektor Industri'],['pic','Nama Narahubung (PIC)'],['region','Wilayah Sasaran Program CSR'],['notes','Rencana Kolaborasi & Catatan','ta']],t:r=>r.data.company,s:r=>`${r.data.sector} • ${r.data.region}`},
report:{tab:'Realisasi & LPJ',e:'Form Penanggung Jawab Kegiatan',g:'Koordinat GPS Lokasi Kegiatan',h:'Input Realisasi Kegiatan, Foto & Dana Digunakan',d:'Lengkapi data penanggung jawab, jumlah dana yang digunakan, foto dokumentasi kegiatan, dan titik lokasi peta.',l:'Foto Realisasi Kegiatan & Dana Digunakan',f:[['coordinator','Nama Penanggung Jawab Kegiatan'],['kta','Nomor KTA Penanggung Jawab'],['fundUsed','Jumlah Dana yang Digunakan (Rp)','number'],['pilar','Pilar / Jenis Kegiatan','s',['RELIGI Peduli','RELIGI Cerdas','RELIGI Harmoni','RELIGI Berbudaya','RELIGI Kreatif']],['region','Nama & Lokasi Kegiatan']],photos:1,t:r=>`${r.data.region} — ${rp(r.data.fundUsed)}`,s:r=>`PJ: ${r.data.coordinator} • ${r.data.pilar}`},
news:{tab:'Berita',e:'Kabar & Dokumentasi Gerakan',ng:1,h:'Input Berita / Rilis Kegiatan',d:'Diisi oleh Koordinator Media atau Super Admin. Berita langsung tampil di halaman publik.',l:'Berita & Kabar Terbaru RELIGI',f:[['title','Judul Berita'],['category','Kategori','s',['Kegiatan Wilayah','Rilis Pers','Inspirasi Kader','Pengumuman']],['region','Wilayah / Simpul'],['summary','Ringkasan Berita','ta']],photos:1,t:r=>r.data.title,s:r=>`${r.data.category} • ${r.data.region} — ${r.data.summary}`},
tv:{tab:'RELIGI TV',e:'Siaran & Dokumentasi Video',ng:1,h:'Tambah Video YouTube — RELIGI TV',d:'Cukup tempel link YouTube biasa (watch, youtu.be, atau Shorts). Video otomatis tampil dan bisa diputar langsung di portal.',l:'Tayangan Terbaru RELIGI TV',f:[['title','Judul Video / Kajian'],['category','Kategori','s',['Kajian & Inspirasi','Liputan Kegiatan','Podcast Pemuda','Edukasi Kader']],['url','Link YouTube (contoh: https://youtu.be/xxxxx)'],['desc','Deskripsi Singkat','ta']],t:r=>r.data.title,s:r=>`${r.data.category} — ${r.data.desc}`},
market:{tab:'Marketplace',e:'Ekonomi Kreatif Kader RELIGI',ng:1,h:'Pasang Produk UMKM Kader',d:'Khusus kader terverifikasi. Masukkan No. KTA dan No. WhatsApp yang terdaftar untuk memajang produk.',l:'Etalase Produk Kader RELIGI',f:[['kta','Nomor KTA Kader (wajib, sudah terverifikasi)'],['phone','No. WhatsApp Penjual (aktif)','tel'],['product','Nama Produk / Jasa'],['price','Harga (Rp)','number'],['region','Kota / Wilayah'],['desc','Deskripsi Produk','ta']],photos:1,t:r=>`${r.data.product} — ${rp(r.data.price)}`,s:r=>`${r.data.region} • WA: ${r.data.phone} — ${r.data.desc}`}
};
function toast(m,e){const d=document.createElement('div');d.className='px-4 py-2 rounded-xl text-white text-sm shadow '+(e?'bg-rose-700':'bg-teal-800');d.textContent=m;$('#toast').append(d);setTimeout(()=>d.remove(),4000)}
async function api(u,b){const r=await fetch(u,b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Gagal');return j}
function go(t){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id==='t-'+t));document.querySelectorAll('#nav button[data-t]').forEach(b=>{const isSub=b.classList.contains('nav-sub');if(isSub){b.className='nav-sub text-left w-full px-3 py-1.5 rounded-lg text-xs '+(b.dataset.t===t?'bg-sky-400 text-slate-900 font-bold':'text-slate-200 hover:bg-sky-400 hover:text-slate-900')}else{b.className='px-3 py-1.5 rounded-lg whitespace-nowrap '+(b.dataset.t===t?'bg-sky-400 text-slate-900 font-bold':'text-slate-300')}});if(t==='map'){initMap();setTimeout(()=>{map.invalidateSize();drawMap()},50)}scrollTo(0,0)}
function build(){
 buildStatic();
 const navGroups=[
  {label:'Beranda',t:'home'},
  {label:'Profil & Edukasi',items:[['hist','Sejarah & Tokoh'],['acad','Akademi & Modul'],['sim','Simulasi & Kuis']]},
  {label:'Media & Pasar',items:[['news','Berita'],['tv','RELIGI TV'],['market','Marketplace']]},
  {label:'Program & Peta',items:[['map','Peta Sebaran GPS'],['report','Realisasi & LPJ']]},
  {label:'Kolaborasi',items:[['donation','Donasi Publik'],['partner','Kemitraan CSR'],['complaint','Pengaduan Warga']]},
  {label:'Kader',items:[['member','Gabung Kader & KTA'],['aid','Layanan Kader']]}
 ];
 $('#nav').innerHTML=navGroups.map(g=>{
  if(g.t)return `<button data-t="${g.t}" onclick="go('${g.t}')">${g.label}</button>`;
  return `<div class="relative group shrink-0"><button type="button" class="px-3 py-1.5 rounded-lg whitespace-nowrap text-slate-300 hover:text-white flex items-center gap-1">${g.label} <span class="text-[10px]">▾</span></button><div class="hidden group-hover:block absolute left-0 top-full pt-1 z-[1500] min-w-[180px]"><div class="bg-slate-900 border border-white/15 rounded-xl p-1.5 shadow-xl flex flex-col gap-1">${g.items.map(([t,l])=>`<button data-t="${t}" onclick="go('${t}')" class="nav-sub text-left w-full px-3 py-1.5 rounded-lg text-xs text-slate-200 hover:bg-sky-400 hover:text-slate-900">${l}</button>`).join('')}</div></div></div>`;
 }).join('');
 Object.entries(K).forEach(([k,c])=>{
  const sec=document.createElement('section');sec.id='t-'+k;sec.className='tab space-y-5';
  sec.innerHTML=`${TOP[k]||''}<div class="grid lg:grid-cols-2 gap-5"><form data-kind="${k}" class="card p-5 space-y-3" onsubmit="send(event,'${k}')"><span class="text-xs font-bold uppercase text-teal-700">${c.e||''}</span><h2 class="font-extrabold text-xl">${c.h}</h2><p class="text-xs text-slate-600">${c.d||''}</p>${k==='donation'?'<div id="rek" class="p-3 rounded-xl bg-slate-900 text-teal-200 text-sm font-mono"></div>':''}
  ${c.f.map(([n,l,t,o])=>`<label class="block text-xs font-bold">${l}${t==='s'?`<select name="${n}" data-opt="${k}.${n}" class="inp">${o.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:t==='ta'?`<textarea name="${n}" rows="3" class="inp" required></textarea>`:`<input name="${n}" type="${t==='o'?'text':t||'text'}" class="inp" ${t==='o'?'':'required'}>`}</label>`).join('')}
  ${c.photos?'<label class="block text-xs font-bold">Foto kegiatan / produk (maks 4)<input type="file" accept="image/*" multiple onchange="photos(event)"></label><div id="pv" class="flex gap-2"></div>':''}
  ${c.ng?'':`<div class="p-3 rounded-xl bg-slate-50 border space-y-2"><b class="text-xs">${c.g}</b><div class="flex flex-wrap gap-2"><button type="button" class="btn" onclick="gps('${k}')">📍 GPS Saya</button><button type="button" class="btn2" onclick="pick('${k}')">🗺 Pilih / Cari di Peta</button></div>
  <div class="grid grid-cols-2 gap-2"><input name="lat" class="inp" placeholder="Latitude" readonly required><input name="lng" class="inp" placeholder="Longitude" readonly required></div><p class="text-[11px] text-slate-500" id="gs-${k}">Koordinat wajib. Titik harus dikunci agar tampil akurat di peta.</p></div>`}
  <button class="btn w-full">Kirim</button>${k==='donation'?'<div id="rc"></div><div class="flex gap-2"><input id="rq" class="inp" placeholder="Cek kode kuitansi, cth RLG→DON-1234"><button type="button" class="btn2" onclick="rcFind()">Cek</button></div>':''}</form><div class="space-y-5">${k==='partner'?CALC:''}${k==='member'?KTA:''}<div class="card p-5 ${c.nl?'hidden':''}"><h3 class="font-extrabold mb-3">${c.l||'Data Terverifikasi'}</h3><div id="l-${k}" class="space-y-2 max-h-[600px] overflow-y-auto"></div></div></div></div>`;
  $('main').append(sec);
  if(k==='report'||k==='news'||k==='market'||k==='tv'){
   const box=$('#cmf-'+k)||$('#cmf');
   if(box)box.append(sec.querySelector('form'));
   sec.children[sec.children.length-1].className='';
   $('#l-'+k).className=k==='tv'?'grid sm:grid-cols-2 lg:grid-cols-3 gap-4':'grid md:grid-cols-2 lg:grid-cols-3 gap-4';
  }
 });

 $('#mapf').innerHTML=[['all','Semua Titik'],['member','Pengurus & Kader'],['complaint','Layanan Pengaduan'],['report','Input Koordinator'],['donation','Donatur Perorangan'],['partner','Mitra Perusahaan CSR']].map(([k,l])=>`<button class="${k==='all'?'btn':'btn2'}" onclick="fl('${k}')">${l}</button>`).join('');
}
let mf='all';function fl(k){mf=k;drawMap()}
function initMap(){if(map)return;map=L.map('map').setView([-2.5,118],5);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);lg=L.layerGroup().addTo(map)}
let PL=[];
function sel(a,b,t){const x=$('#mst');if(!x)return;x.textContent=t;$('#msc').textContent=`Koordinat: ${(+a).toFixed(6)}, ${(+b).toFixed(6)}`;$('#msl').href=`https://www.google.com/maps?q=${a},${b}`}
function viewPt(i){const r=PL[i];if(!map)return;map.setView([r.data.lat,r.data.lng],16);sel(r.data.lat,r.data.lng,K[r.kind].t(r))}
function drawMap(){const ap=R.filter(r=>r.status==='approved'),cn=k=>ap.filter(r=>r.kind===k).length;[['mc1',cn('member')],['mc2',cn('complaint')],['mc3',cn('report')],['mc4',cn('donation')+cn('partner')]].forEach(([i,v])=>{const e=$('#'+i);if(e)e.textContent=v});
 PL=ap.filter(r=>r.data.lat&&(mf==='all'||r.kind===mf));
 $('#mdir').innerHTML=PL.length?PL.map((r,i)=>`<button class="w-full text-left p-3 rounded-xl bg-slate-50 border" onclick="viewPt(${i})"><span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900">${K[r.kind].tab}</span> <span class="text-[11px] font-mono text-slate-500">${(+r.data.lat).toFixed(4)}, ${(+r.data.lng).toFixed(4)}</span><p class="text-xs font-bold mt-1">${esc(K[r.kind].t(r))}</p><p class="text-[11px] text-slate-600">${esc(K[r.kind].s(r))}</p></button>`).join(''):'<p class="text-xs text-slate-500 p-3">Belum ada titik GPS terverifikasi untuk kategori ini.</p>';
 if(!map)return;lg.clearLayers();const pts=[];PL.forEach(r=>{const ll=[r.data.lat,r.data.lng];pts.push(ll);const ph=(r.data.photos||[])[0];L.circleMarker(ll,{radius:9,color:'#fff',weight:2,fillColor:COL[r.kind],fillOpacity:.95}).addTo(lg).on('click',()=>sel(ll[0],ll[1],K[r.kind].t(r))).bindPopup(`<b>${esc(K[r.kind].t(r))}</b><br>${esc(K[r.kind].s(r))}<br><small>${ll[0].toFixed(5)}, ${ll[1].toFixed(5)}</small>${ph?`<img src="${ph}" style="width:200px;margin-top:6px;border-radius:8px">`:''}<br><a target="_blank" href="https://www.google.com/maps?q=${ll}">Buka di Google Maps</a>`)});if(pts.length)map.fitBounds(pts,{padding:[40,40],maxZoom:14})}
function render(){
 const ap=R.filter(r=>r.status==='approved');
 Object.keys(K).forEach(k=>{const l=ap.filter(r=>r.kind===k);$('#l-'+k).innerHTML=l.length?l.map(k==='report'?repCard:k==='tv'?tvCard:r=>`<div class="p-3 border rounded-xl"><b class="text-sm">${esc(K[k].t(r))}</b><p class="text-xs text-slate-600">${esc(K[k].s(r))}</p>${(r.data.photos||[]).map(p=>`<img src="${p}" class="inline-block h-20 mt-2 mr-1 rounded-lg">`).join('')}${r.data.lat?`<button class="block text-xs text-teal-700 mt-1" onclick="viewOn(${r.data.lat},${r.data.lng})">📍 Lihat di peta</button>`:''}</div>`).join(''):'<p class="text-xs text-slate-500">Belum ada data terverifikasi.</p>'});
 const m=ap.find(r=>r.kind==='member');if($('#kta1')&&!KM){if(m)ktaShow({code:m.code,at:m.created_at,...m.data});else $('#kta1').textContent='Belum ada anggota terverifikasi.'}
 const tvList=ap.filter(r=>r.kind==='tv').slice(0,3);
 if($('#htv')){
  $('#htv').innerHTML=tvList.length?`
  <div class="card p-5 space-y-4 border-2 border-rose-500/40">
    <div class="flex flex-wrap justify-between items-center gap-2">
      <div>
        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-600 text-white uppercase tracking-wider">● On Air — Highlight</span>
        <h2 class="text-xl font-extrabold mt-1">RELIGI TV • Tayangan Terbaru</h2>
      </div>
      <button class="btn" onclick="go('tv')">Lihat Semua Video →</button>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${tvList.map(tvCard).join('')}
    </div>
  </div>`:`
  <div class="card p-5 flex flex-wrap justify-between items-center gap-3 border border-rose-500/30">
    <div>
      <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-600 text-white uppercase">RELIGI TV</span>
      <h3 class="font-extrabold text-lg mt-1">Kajian, Podcast & Liputan Gerakan</h3>
      <p class="text-xs text-slate-500">Tambahkan video YouTube lewat Login Portal → Input RELIGI TV agar otomatis tayang di sini.</p>
    </div>
    <button class="btn" onclick="go('tv')">Buka RELIGI TV →</button>
  </div>`;
 }
 lpj();drawMap()}
function viewOn(a,b){go('map');setTimeout(()=>map.setView([a,b],16),120)}
function applySite(){const t=S.theme||{},r=document.documentElement.style;
 [['--a',t.a],['--b',t.b],['--p',t.p],['--bg',t.bg],['--r',t.r]].forEach(([k,v])=>v&&r.setProperty(k,v));
 $('#hero').style.backgroundImage=S.heroImg?`linear-gradient(135deg,rgba(4,13,33,.86),rgba(11,34,86,.78)),url(${S.heroImg})`:'';
 const lgEl=$('#logo');
 if(lgEl){lgEl.src='/logo.png';lgEl.style.background='transparent';lgEl.classList.remove('hidden')}
 Object.entries(S.texts||{}).forEach(([k,v])=>{const e=document.querySelector(`[data-k="${k}"]`);if(e)e.textContent=v});
 $('#rek').innerHTML=(S.rekening||'Rekening Resmi RELIGI — Bank BCA 2790436591 a.n. Yayasan Relawan Inspirasi Generasi Indonesia')+' <button type="button" class="btn2 ml-2" onclick="navigator.clipboard&&navigator.clipboard.writeText(\'2790436591\');toast(\'No. rekening 2790436591 disalin\')">Salin No. Rekening</button>';
 document.querySelectorAll('[data-opt]').forEach(s=>{const o=(S.options||{})[s.dataset.opt];if(o&&o.length){const v=s.value;s.innerHTML=o.map(x=>`<option>${esc(x)}</option>`).join('');s.value=v}});
 if(typeof KM!=='undefined'&&KM&&$('#kta1'))ktaShow(KM)}
async function load(){const j=await api('/api/data');R=j.records;S=j.settings||{};admin=j.admin;who=j.who;COORDS=j.coords||[];applySite();render();if(admin)showAdmin();if(!$('#cm').classList.contains('hidden'))showCoord()}
// ----- Lokasi akurat -----
function gps(k){const s=$('#gs-'+k);if(!navigator.geolocation)return s.textContent='GPS tidak didukung.';s.textContent='Mengambil lokasi akurat…';
 navigator.geolocation.getCurrentPosition(p=>{setLL(k,p.coords.latitude,p.coords.longitude);const a=Math.round(p.coords.accuracy);s.textContent=`Terkunci (akurasi ±${a} m).`+(a>100?' Akurasi rendah — sempurnakan lewat "Pilih di Peta".':'');if(a>100)pick(k,p.coords.latitude,p.coords.longitude)},e=>s.textContent='Izin lokasi ditolak — gunakan "Pilih / Cari di Peta".',{enableHighAccuracy:true,timeout:20000,maximumAge:0})}
function setLL(k,a,b){const f=$('form[data-kind="'+k+'"]');f.lat.value=(+a).toFixed(6);f.lng.value=(+b).toFixed(6)}
let pm,pmk,pkK;function pick(k,a,b){pkK=k;$('#pk').classList.remove('hidden');const f=$('form[data-kind="'+k+'"]');a=a||+f.lat.value||-6.9175;b=b||+f.lng.value||107.6191;
 if(!pm){pm=L.map('pkmap');L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(pm);pmk=L.marker([a,b],{draggable:true}).addTo(pm);pmk.on('dragend',pkU);pm.on('click',e=>{pmk.setLatLng(e.latlng);pkU()})}
 setTimeout(()=>{pm.invalidateSize();pm.setView([a,b],f.lat.value||arguments[1]?17:12);pmk.setLatLng([a,b]);pkU()},80)}
function pkU(){const p=pmk.getLatLng();$('#pkinfo').textContent=`${p.lat.toFixed(6)}, ${p.lng.toFixed(6)}`}
async function pkSearch(){const q=$('#pkq').value.trim();if(!q)return;try{const r=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=id&q='+encodeURIComponent(q))).json();if(!r[0])return toast('Alamat tidak ditemukan',1);pm.setView([r[0].lat,r[0].lon],16);pmk.setLatLng([r[0].lat,r[0].lon]);pkU()}catch{toast('Pencarian gagal',1)}}
function pkOk(){const p=pmk.getLatLng();setLL(pkK,p.lat,p.lng);$('#gs-'+pkK).textContent='Titik dipilih manual di peta.';pkClose()}
function pkClose(){$('#pk').classList.add('hidden')}
// ----- Kirim data -----
let PH=[];function img(file,max,q,asPng){return new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const i=new Image();i.onload=()=>{let w=i.width,h=i.height,s=Math.min(1,max/Math.max(w,h));w*=s;h*=s;const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);res(asPng?c.toDataURL('image/png'):c.toDataURL('image/jpeg',q))};i.src=fr.result};fr.readAsDataURL(file)})}
async function photos(e){PH=await Promise.all([...e.target.files].slice(0,4).map(f=>img(f,900,.7)));$('#pv').innerHTML=PH.map(p=>`<img src="${p}" class="h-16 rounded">`).join('')}
async function send(e,k){e.preventDefault();const f=e.target,d={};K[k].f.forEach(([n,,t])=>d[n]=t==='number'?+f[n].value:f[n].value.trim());if(k==='member'){d.role='Kader Relawan';d.level='Kader Pratama (Relawan Pemula)'}d.lat=f.lat?f.lat.value:'';d.lng=f.lng?f.lng.value:'';if(k==='report'||k==='news'||k==='market')d.photos=PH;if(k==='report'||k==='aid'||k==='market')d.kta=d.kta.toUpperCase();
 try{const j=await api(k==='report'?'/api/coord?action=lpj':'/api/submit',{kind:k,data:d});toast(j.status==='approved'?`${K[k].tab} ${j.code} tersimpan & tampil di publik.`:`Terkirim! Kode: ${j.code} — menunggu persetujuan admin.`);if(k==='report')load();if(k==='donation')showRc({code:j.code,...d});if(k==='member')ktaShow({code:j.code,...d});f.reset();if(k==='member')lockNewMemberDefaults();PH=[];if($('#pv'))$('#pv').innerHTML=''}catch(x){toast(x.message,1)}}
// ----- Portal Terpadu & Admin -----
function cmTab(t){['report','news','market','tv'].forEach(x=>{const el=$('#cmf-'+x),bt=$('#bt-cm-'+x);if(el)el.classList.toggle('hidden',x!==t);if(bt)bt.className=(x===t)?'btn':'btn2'})}
function openKaderMarket(){$('#cm-login').classList.add('hidden');$('#cm-work').classList.remove('hidden');$('#cm-who').textContent='Mode Kader: Input Produk Marketplace';$('#cm-out').classList.add('hidden');['report','news','tv'].forEach(x=>{if($('#bt-cm-'+x))$('#bt-cm-'+x).classList.add('hidden')});cmTab('market')}
function openCoord(){$('#cm').classList.remove('hidden');showCoord()}
function showCoord(){const ok=!!who;$('#cm-login').classList.toggle('hidden',ok);$('#cm-work').classList.toggle('hidden',!ok);if(ok){$('#cm-who').textContent=who.role==='admin'?'Masuk sebagai Super Admin':'Koordinator: '+who.name;$('#cm-out').classList.toggle('hidden',who.role==='admin');['report','news','tv'].forEach(x=>{if($('#bt-cm-'+x))$('#bt-cm-'+x).classList.remove('hidden')});cmTab('report')}}
async function clogin(){try{await api('/api/coord?action=login',{username:$('#cu-n').value,password:$('#cu-p').value});await load();showCoord()}catch(x){toast(x.message,1)}}
async function clogout(){await api('/api/coord?action=logout',{});who=null;await load();showCoord()}
function coordEd(){$('#cl2').innerHTML=COORDS.map(u=>`<div class="flex justify-between items-center p-2 border rounded-xl"><b>${esc(u)}</b><button class="btn" style="background:#e11d48" onclick="delCoord('${esc(u)}')">Hapus</button></div>`).join('')||'<p>Belum ada akun koordinator.</p>'}
async function addCoord(){try{await api('/api/admin?action=coordAdd',{username:$('#n-u').value,password:$('#n-p').value});$('#n-p').value='';toast('Akun koordinator tersimpan');await load();coordEd()}catch(x){toast(x.message,1)}}
async function delCoord(u){if(!confirm('Hapus akun '+u+'?'))return;await api('/api/admin?action=coordDel',{username:u});await load();coordEd()}
function openAdmin(){$('#adm').classList.remove('hidden');if(admin)showAdmin()}
async function login(){try{await api('/api/admin?action=login',{password:$('#a-pw').value});admin=true;await load()}catch(x){toast(x.message,1)}}
async function logout(){await api('/api/admin?action=logout',{});admin=false;location.reload()}
function showAdmin(){$('#a-login').classList.add('hidden');$('#a-work').classList.remove('hidden');const t=S.theme||{};$('#c-a').value=t.a||'#0a1f4d';$('#c-b').value=t.b||'#1d4ed8';$('#c-p').value=t.p||'#3b82f6';$('#c-bg').value=t.bg||'#0a1128';$('#c-r').value=t.r||'1rem';$('#c-rek').value=S.rekening||'';atab('mod');modList()}
function atab(t){['mod','look','opt','coord'].forEach(x=>$('#a-'+x).classList.toggle('hidden',x!==t));if(t==='opt')optEd();if(t==='coord')coordEd();if(t==='mod')modList()}
function modList(){$('#mk').innerHTML=Object.keys(K).map(k=>`<button class="${k===modKind?'btn':'btn2'}" onclick="modKind='${k}';modList()">${K[k].tab} (${R.filter(r=>r.kind===k).length})</button>`).join('');
 $('#ml').innerHTML=R.filter(r=>r.kind===modKind).map(r=>`<div class="p-3 border rounded-xl flex justify-between gap-2"><div class="text-xs"><b>${esc(K[r.kind].t(r))}</b> <span class="px-2 rounded-full ${r.status==='approved'?'bg-emerald-100':'bg-amber-100'}">${r.status==='approved'?'Disetujui':'Menunggu'}</span><br>${esc(K[r.kind].s(r))}<br>${r.data.phone?'WA: '+esc(r.data.phone)+' • ':''}${r.data.lat?'GPS '+r.data.lat+', '+r.data.lng:''}</div><div class="flex gap-1 shrink-0">${r.kind==='member'?`<button class="btn2" title="Edit Jabatan & Level" onclick="openEditMember(${r.id})">✏️</button>`:''}${r.status!=='approved'?`<button class="btn" onclick="act('approve',${r.id})">✓</button>`:''}<button class="btn" style="background:#e11d48" onclick="act('delete',${r.id})">🗑</button></div></div>`).join('')||'<p class="text-xs">Kosong.</p>'}
async function act(a,id){if(a==='delete'&&!confirm('Hapus data ini?'))return;await api('/api/admin?action='+a,{id});await load();modList()}
async function saveSite(){S.theme={a:$('#c-a').value,b:$('#c-b').value,p:$('#c-p').value,bg:$('#c-bg').value,r:$('#c-r').value};S.rekening=$('#c-rek').value;grabTexts();try{await api('/api/admin?action=settings',{settings:S});applySite();toast('Tampilan & redaksi dipublikasikan.')}catch(x){toast(x.message,1)}}
function grabTexts(){S.texts=S.texts||{};document.querySelectorAll('[data-k]').forEach(e=>S.texts[e.dataset.k]=e.textContent.trim())}
async function upImg(e,k,m){S[k]=await img(e.target.files[0],m,k==='logo'?1:.85,k==='logo');applySite();toast('Gambar dimuat — klik Simpan & Publikasikan.')}
function toggleEdit(){editing=!editing;document.body.classList.toggle('edit',editing);document.querySelectorAll('[data-k]').forEach(e=>e.contentEditable=editing);$('#ebtn').textContent=editing?'Matikan Edit Teks':'Aktifkan Edit Teks Langsung di Halaman';if(editing){$('#adm').classList.add('hidden');toast('Klik teks bergaris biru untuk mengedit, lalu buka Super Admin → Simpan.')}}
function optEd(){$('#optg').innerHTML=[...document.querySelectorAll('[data-opt]')].filter((s,i,a)=>a.findIndex(x=>x.dataset.opt===s.dataset.opt)===i).map(s=>`<label class="block font-bold">${s.dataset.opt}<textarea data-o="${s.dataset.opt}" rows="4" class="inp">${[...s.options].map(o=>esc(o.text)).join('\n')}</textarea></label>`).join('')}
async function saveOpts(){S.options={};document.querySelectorAll('[data-o]').forEach(t=>S.options[t.dataset.opt]=t.value.split('\n').map(x=>x.trim()).filter(Boolean));try{await api('/api/admin?action=settings',{settings:S});applySite();toast('Dropdown tersimpan.')}catch(x){toast(x.message,1)}}

const KTA=`<div class="card p-5 space-y-3 text-sm"><p class="text-[11px] font-bold uppercase tracking-widest text-teal-700">Kartu Tanda Anggota Digital — RELIGI Indonesia</p><div id="kta1">Belum ada anggota.</div><div class="flex gap-2"><input id="kq" class="inp" placeholder="Cari No. KTA, cth RLG-2026-1234"><button type="button" class="btn2" onclick="ktaFind()">Cari</button></div><button type="button" class="btn w-full" onclick="dlKta()">Unduh KTA Digital (PNG)</button></div>`;
let KM=null;
function ktaText(m){return ['KARTU TANDA ANGGOTA DIGITAL - RELIGI INDONESIA','No. KTA: '+m.code,'Nama: '+m.name,'Peran: '+m.role,'Jenjang: '+(m.level||'-'),'Instansi: '+m.institution,'Domisili: '+m.city+', '+m.province,m.phone?'WhatsApp: '+m.phone:null,'Terdaftar: '+new Date(m.at||Date.now()).toLocaleDateString('id-ID'),'Verifikasi: '+location.origin+'/?kta='+m.code].filter(Boolean).join('\n')}
function qrOf(t){try{if(qrcode.stringToBytesFuncs&&qrcode.stringToBytesFuncs['UTF-8'])qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8']}catch(e){}const q=qrcode(0,'L');q.addData(t);q.make();return q}
function qrSvg(q,px){const n=q.getModuleCount(),m=4;let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+m},${r+m}h1v1h-1z`;return `<svg viewBox="0 0 ${n+2*m} ${n+2*m}" width="${px}" height="${px}" shape-rendering="crispEdges" class="rounded-lg mx-auto"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#0a1f4d"/></svg>`}
function ktaShow(m){
  KM=m;
  const logoHtml=`<img src="/logo.png" alt="Logo RELIGI" class="h-11 w-auto max-w-[190px] mx-auto object-contain mb-1" style="background:transparent">`;
  $('#kta1').innerHTML=`<div class="mx-auto w-[300px] rounded-[28px] overflow-hidden text-center relative border border-amber-300/30 shadow-2xl" style="background:radial-gradient(circle at 85% 15%,rgba(56,189,248,.22),transparent 45%),radial-gradient(circle at 15% 85%,rgba(245,158,11,.15),transparent 45%),linear-gradient(155deg,#040d21 0%,#0b2256 52%,#071535 100%)">
    <div class="h-1.5 w-full" style="background:linear-gradient(90deg,#f59e0b,#38bdf8,#f59e0b)"></div>
    <div class="px-5 pt-3 pb-4 space-y-2.5">
      <div class="w-14 h-2.5 mx-auto rounded-full bg-slate-950/70 border border-white/20"></div>
      <div class="pt-1">${logoHtml}</div>
      <p class="text-[9px] font-bold tracking-[0.28em] text-amber-300/90 uppercase">Kartu Tanda Anggota Digital</p>
      <div class="h-px w-3/4 mx-auto" style="background:linear-gradient(90deg,transparent,rgba(251,191,36,.55),transparent)"></div>
      <div class="w-20 h-20 mx-auto rounded-full p-[3px] shadow-lg" style="background:linear-gradient(135deg,#38bdf8,#f59e0b)">
        <div class="w-full h-full rounded-full bg-slate-900/90 flex items-center justify-center text-3xl font-extrabold text-white tracking-wider">${esc((m.name||'?')[0].toUpperCase())}</div>
      </div>
      <div class="space-y-1">
        <p class="font-extrabold text-[17px] leading-snug text-white tracking-wide">${esc(m.name)}</p>
        <p class="text-[11px] font-medium text-sky-200">${esc(m.role)}</p>
        ${m.level?`<p class="inline-block text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/35">${esc(m.level)}</p>`:''}
      </div>
      <div class="mx-auto w-fit px-4 py-1.5 rounded-xl bg-white/10 border border-sky-300/30 backdrop-blur-sm">
        <p class="text-[8px] uppercase tracking-[0.2em] text-slate-300">Nomor Registrasi Kader</p>
        <p class="font-mono text-sm font-extrabold tracking-widest text-sky-300">${esc(m.code)}</p>
      </div>
      <p class="text-[11px] text-slate-200 leading-tight">${esc(m.institution)}<br><span class="text-slate-300">${esc(m.city)}, ${esc(m.province)}</span></p>
      <div class="mx-auto w-fit p-2.5 rounded-2xl bg-white shadow-lg border-2 border-amber-300/50">
        ${qrSvg(qrOf(ktaText(m)),128)}
      </div>
      <p class="text-[9px] text-sky-200/80 italic">Pindai QR untuk verifikasi keanggotaan resmi</p>
      <div class="pt-2 border-t border-white/10 flex justify-between items-center text-[8px] tracking-wider text-slate-400 uppercase">
        <span>RELIGI Indonesia</span>
        <span class="text-amber-300/80 font-bold">Verified Kader</span>
      </div>
    </div>
  </div>`;
}
function ktaFind(){const c=$('#kq').value.trim().toUpperCase(),r=R.find(x=>x.kind==='member'&&(x.code||'').toUpperCase()===c);r?ktaShow({code:r.code,at:r.created_at,...r.data}):toast('KTA tidak ditemukan / belum diverifikasi',1)}
function dlKta(){
  if(!KM)return toast('Belum ada KTA untuk diunduh',1);
  const stripDarkBg=(im)=>{
    const oc=document.createElement('canvas');oc.width=im.width;oc.height=im.height;
    const ox=oc.getContext('2d');ox.drawImage(im,0,0);
    const id=ox.getImageData(0,0,oc.width,oc.height),d=id.data;
    for(let i=0;i<d.length;i+=4){
      const max=Math.max(d[i],d[i+1],d[i+2]);
      if(max<45){d[i+3]=0}
      else if(max<110){d[i+3]=Math.min(d[i+3],Math.round((max-45)*3.9))}
    }
    ox.putImageData(id,0,0);
    return oc;
  };
  const draw=(lgImg)=>{
    const W=960,H=1520,c=document.createElement('canvas');c.width=W;c.height=H;
    const x=c.getContext('2d');
    const bg=x.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,'#040d21');bg.addColorStop(0.52,'#0b2256');bg.addColorStop(1,'#061331');
    x.fillStyle=bg;x.beginPath();x.roundRect(0,0,W,H,64);x.fill();
    x.save();x.beginPath();x.roundRect(0,0,W,H,64);x.clip();
    const gl1=x.createRadialGradient(W*0.85,H*0.14,20,W*0.85,H*0.14,480);
    gl1.addColorStop(0,'rgba(56,189,248,0.26)');gl1.addColorStop(1,'rgba(56,189,248,0)');
    x.fillStyle=gl1;x.fillRect(0,0,W,H);
    const gl2=x.createRadialGradient(W*0.12,H*0.84,20,W*0.12,H*0.84,460);
    gl2.addColorStop(0,'rgba(245,158,11,0.18)');gl2.addColorStop(1,'rgba(245,158,11,0)');
    x.fillStyle=gl2;x.fillRect(0,0,W,H);
    x.strokeStyle='rgba(255,255,255,0.04)';x.lineWidth=2;
    for(let i=-H;i<W+H;i+=85){x.beginPath();x.moveTo(i,0);x.lineTo(i+H*0.6,H);x.stroke()}
    x.save();x.translate(W/2,H/2);x.rotate(-0.48);
    x.fillStyle='rgba(255,255,255,0.03)';x.font='bold 180px sans-serif';x.textAlign='center';
    x.fillText('RELIGI',0,-220);x.fillText('RELIGI',0,320);
    x.restore();
    const topBar=x.createLinearGradient(0,0,W,0);
    topBar.addColorStop(0,'#f59e0b');topBar.addColorStop(0.5,'#38bdf8');topBar.addColorStop(1,'#f59e0b');
    x.fillStyle=topBar;x.fillRect(0,0,W,18);
    x.restore();
    x.strokeStyle='rgba(251,191,36,0.38)';x.lineWidth=4;
    x.beginPath();x.roundRect(14,14,W-28,H-28,54);x.stroke();
    x.fillStyle='rgba(2,6,23,0.8)';x.beginPath();x.roundRect(W/2-78,52,156,28,14);x.fill();
    x.strokeStyle='rgba(255,255,255,0.22)';x.lineWidth=2;x.stroke();
    x.textAlign='center';
    if(lgImg){
      const cleanLogo=stripDarkBg(lgImg);
      const maxW=460,maxH=120,ratio=Math.min(maxW/cleanLogo.width,maxH/cleanLogo.height,1);
      const dw=cleanLogo.width*ratio,dh=cleanLogo.height*ratio;
      x.drawImage(cleanLogo,(W-dw)/2,108+(maxH-dh)/2,dw,dh);
    }else{
      x.fillStyle='#fff';x.font='bold 78px sans-serif';x.fillText('RELIGI',W/2,195);
    }
    x.fillStyle='#fcd34d';x.font='bold 24px sans-serif';
    x.fillText('KARTU TANDA ANGGOTA DIGITAL',W/2,268);
    const sep=x.createLinearGradient(160,0,W-160,0);
    sep.addColorStop(0,'rgba(251,191,36,0)');sep.addColorStop(0.5,'rgba(251,191,36,0.75)');sep.addColorStop(1,'rgba(251,191,36,0)');
    x.fillStyle=sep;x.fillRect(160,296,W-320,3);
    const ring=x.createLinearGradient(W/2-110,335,W/2+110,555);
    ring.addColorStop(0,'#38bdf8');ring.addColorStop(1,'#f59e0b');
    x.beginPath();x.arc(W/2,445,112,0,7);x.fillStyle=ring;x.fill();
    x.beginPath();x.arc(W/2,445,102,0,7);x.fillStyle='#081739';x.fill();
    x.fillStyle='#fff';x.font='bold 104px sans-serif';x.fillText((KM.name||'?')[0].toUpperCase(),W/2,482);
    let fs=58;x.font='bold '+fs+'px sans-serif';
    while(x.measureText(KM.name).width>W-120&&fs>28){fs-=2;x.font='bold '+fs+'px sans-serif'}
    x.fillStyle='#ffffff';x.fillText(KM.name,W/2,626);
    x.fillStyle='#bae6fd';x.font='30px sans-serif';
    x.fillText(KM.role,W/2,676,W-120);
    if(KM.level){
      const lv=KM.level.toUpperCase();x.font='bold 22px sans-serif';
      const lw=Math.min(x.measureText(lv).width+64,W-140);
      x.fillStyle='rgba(251,191,36,0.14)';x.strokeStyle='rgba(251,191,36,0.45)';x.lineWidth=2;
      x.beginPath();x.roundRect((W-lw)/2,704,lw,46,23);x.fill();x.stroke();
      x.fillStyle='#fcd34d';x.fillText(lv,W/2,735,lw-24);
    }
    x.fillStyle='rgba(255,255,255,0.08)';x.strokeStyle='rgba(125,211,252,0.4)';x.lineWidth=2;
    x.beginPath();x.roundRect(W/2-270,782,540,104,24);x.fill();x.stroke();
    x.fillStyle='#cbd5e1';x.font='bold 18px sans-serif';x.fillText('NOMOR REGISTRASI KADER',W/2,816);
    x.fillStyle='#7dd3fc';x.font='bold 44px monospace';x.fillText(KM.code,W/2,866);
    x.fillStyle='#e2e8f0';x.font='28px sans-serif';x.fillText(KM.institution,W/2,942,W-120);
    x.fillStyle='#94a3b8';x.font='26px sans-serif';x.fillText(KM.city+', '+KM.province,W/2,982,W-120);
    const q=qrOf(ktaText(KM)),n=q.getModuleCount(),mg=4,S2=Math.floor(330/(n+2*mg)),T=S2*(n+2*mg),ox=(W-T)/2,oy=1030;
    x.fillStyle='#fff';x.strokeStyle='rgba(251,191,36,0.65)';x.lineWidth=4;
    x.beginPath();x.roundRect(ox-22,oy-22,T+44,T+44,28);x.fill();x.stroke();
    x.fillStyle='#061331';
    for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(ox+(k+mg)*S2,oy+(r+mg)*S2,S2,S2);
    x.fillStyle='#bae6fd';x.font='italic 22px sans-serif';
    x.fillText('Pindai QR untuk verifikasi keanggotaan resmi',W/2,oy+T+62);
    x.fillStyle='rgba(255,255,255,0.12)';x.fillRect(90,H-96,W-180,2);
    x.textAlign='left';x.fillStyle='#94a3b8';x.font='bold 20px sans-serif';
    x.fillText('RELIGI INDONESIA',96,H-54);
    x.textAlign='right';x.fillStyle='#fcd34d';x.font='bold 20px sans-serif';
    x.fillText('VERIFIED KADER',W-96,H-54);
    const a=document.createElement('a');a.download='KTA-'+KM.code+'.png';a.href=c.toDataURL('image/png');a.click();
  };
  const im=new Image();im.onload=()=>draw(im);im.onerror=()=>draw(null);im.src='/logo.png';
}
const TOP={report:`<div class="card p-5 space-y-4"><div class="flex flex-wrap justify-between gap-3"><div><span class="text-xs font-bold uppercase text-teal-700">Realisasi Lapangan & Dana Terpakai</span><h2 data-k="lpj_h" class="text-2xl font-extrabold">Realisasi Kegiatan & LPJ Berbasis Peta</h2><p class="text-xs text-slate-600">Dokumentasi foto realisasi kegiatan dan jumlah dana yang digunakan dari setiap Penanggung Jawab, terhubung langsung ke peta.</p></div><button class="btn h-fit" onclick="go('map')">🗺 Buka Peta Sebaran</button></div><div id="lpjs" class="grid sm:grid-cols-3 gap-3"></div></div>`};
const CALC=`<div class="card p-5 space-y-3"><span class="text-xs font-bold uppercase text-teal-700">Kalkulator Program CSR</span><h3 class="font-extrabold">Simulasi Dampak Kemitraan</h3><p class="text-xs text-slate-600">Sesuaikan alokasi dana CSR untuk melihat estimasi penerima manfaat dan titik simpul yang dapat digerakkan bersama RELIGI.</p><select id="cf" class="inp" onchange="calc()"><option value="rutilahu">RELIGI Peduli — Bedah Rumah & Hunian Layak</option><option value="cerdas">RELIGI Cerdas — Beasiswa & Rumah Belajar</option><option value="kreatif">RELIGI Kreatif — Inkubasi UMKM Pemuda</option></select><div class="flex justify-between text-xs font-bold"><span>Anggaran CSR</span><span id="cl"></span></div><input id="cb" type="range" min="50" max="5000" step="50" value="250" class="w-full" oninput="calc()"><div id="cr" class="p-3 rounded-xl bg-slate-50 border text-sm space-y-1"></div></div>`;
const jm=v=>v>=1000?(v/1000).toLocaleString('id-ID',{maximumFractionDigits:2})+' Milyar':v+' Juta';
function calc(){const b=+$('#cb').value,per={rutilahu:25,cerdas:10,kreatif:15}[$('#cf').value],n=Math.max(Math.floor(b/per),Math.ceil(b/50),1),kl=Math.ceil(n/10),kw=Math.ceil(kl/5);$('#cl').textContent='Rp '+jm(b);$('#cr').innerHTML=`<b>${n} penerima manfaat</b> • ±Rp ${jm(Math.min(50,+(b/n).toFixed(1)))}/penerima (maks. 50 Juta)<br><span class="text-xs">${kw} Koordinator Wilayah → ${kl} Koordinator Lapangan (1 Korwil = 5 Korlap, 1 Korlap = 10 penerima)</span>`}
function lpj(){const e=$('#lpjs');if(!e)return;const ap=R.filter(r=>r.status==='approved'),sm=(k,f)=>ap.filter(r=>r.kind===k).reduce((a,r)=>a+Number(r.data[f]||0),0),C=(t,v,d)=>`<div class="p-4 rounded-2xl bg-slate-50 border"><p class="text-xs font-bold uppercase text-slate-500">${t}</p><p class="text-2xl font-extrabold text-sky-300">${v}</p><p class="text-xs text-slate-500">${d}</p></div>`;e.innerHTML=C('Total Donasi Masuk',rp(sm('donation','amount')),'Akumulasi donasi publik yang telah terverifikasi')+C('Total Dana Terpakai',rp(sm('report','fundUsed')),'Akumulasi dana dari realisasi kegiatan terverifikasi')+C('Realisasi Kegiatan',ap.filter(r=>r.kind==='report').length+' Kegiatan','Seluruh titik kegiatan terhubung ke Peta Sebaran')}
const repCard=r=>`<div class="p-4 rounded-2xl bg-slate-50 border space-y-2">${(r.data.photos||[]).length?`<div class="grid grid-cols-2 gap-2">${r.data.photos.map(p=>`<img src="${p}" class="rounded-xl w-full aspect-video object-cover">`).join('')}</div>`:''}<div class="flex justify-between gap-2"><span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900">${esc(r.data.pilar)}</span><b class="text-sky-300 text-sm">Dana: ${rp(r.data.fundUsed)}</b></div><h4 class="font-bold text-sm">${esc(r.data.region)}</h4><p class="text-[11px] text-slate-500">PJ: ${esc(r.data.coordinator)} • GPS: ${(+r.data.lat).toFixed(4)}, ${(+r.data.lng).toFixed(4)}</p><button class="btn w-full" onclick="viewOn(${r.data.lat},${r.data.lng})">📍 Lihat Lokasi Realisasi di Peta</button></div>`;
function ytId(u){const m=String(u||'').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);return m?m[1]:''}
const tvCard=r=>{const id=ytId(r.data.url);return `<div class="p-4 rounded-2xl bg-slate-50 border space-y-2">${id?`<div class="aspect-video rounded-xl overflow-hidden bg-black"><iframe class="w-full h-full" src="https://www.youtube.com/embed/${id}" title="${esc(r.data.title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`:`<a href="${esc(r.data.url)}" target="_blank" class="btn2 block text-center">Tonton di YouTube</a>`}<div class="flex justify-between items-center gap-2"><span class="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-600 text-white">${esc(r.data.category)}</span><span class="text-[10px] text-slate-400">RELIGI TV</span></div><h4 class="font-bold text-sm">${esc(r.data.title)}</h4><p class="text-xs text-slate-600">${esc(r.data.desc)}</p></div>`};
let RC=null;function showRc(r){RC=r;$('#rc').innerHTML=`<div class="p-3 rounded-xl bg-slate-50 border space-y-1 text-sm"><b>Kuitansi ${esc(r.code)}</b><br>${esc(r.donor)} — ${rp(r.amount)}<br>${esc(r.program)}<br><button type="button" class="btn mt-2" onclick="dlRc()">Unduh Kuitansi HD (PNG)</button></div>`}
function rcFind(){const c=$('#rq').value.trim().toUpperCase(),r=R.find(x=>x.kind==='donation'&&(x.code||'').toUpperCase()===c);r?(showRc({code:r.code,...r.data}),toast('Kuitansi ditemukan')):toast('Kode tidak ditemukan / belum diverifikasi',1)}
function dlRc(){const c=document.createElement('canvas');c.width=1800;c.height=1000;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,1800,1000);g.addColorStop(0,'#0a1f4d');g.addColorStop(1,'#1d4ed8');x.fillStyle=g;x.fillRect(0,0,1800,1000);x.fillStyle='rgba(255,255,255,.1)';x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=3;x.beginPath();x.roundRect(80,80,1640,840,40);x.fill();x.stroke();x.fillStyle='#fff';x.font='bold 56px sans-serif';x.fillText('KUITANSI APRESIASI DONASI — RELIGI',140,200);x.fillStyle='#7dd3fc';x.font='bold 44px monospace';x.fillText('Kode: '+RC.code,140,300);x.fillStyle='#fff';x.font='40px sans-serif';[['Donatur',RC.donor],['Nominal',rp(RC.amount)],['Program',RC.program],['Wilayah',RC.location],['Pesan',RC.message||'-']].forEach((r,i)=>x.fillText(r[0].padEnd(10,' ')+': '+r[1],140,400+i*85));x.fillStyle='#bae6fd';x.font='italic 34px sans-serif';x.fillText('Terima kasih atas kontribusi Anda bagi generasi muda Indonesia.',140,850);const a=document.createElement('a');a.download=RC.code+'.png';a.href=c.toDataURL('image/png');a.click()}
// ----- Konten statis -----
const HIST=[['KH. Ahmad Dahlan','Pergerakan & Kemerdekaan','1868–1923','Menggerakkan filantropi modern (Penolong Kesengsaraan Oemoem) dan pendidikan kemajuan.'],['KH. Hasyim Asy’ari','Pergerakan & Kemerdekaan','1871–1947','Meneguhkan hubungan harmonis antara keislaman dan nasionalisme (Hubbul Wathan Minal Iman).'],['Ki Hadjar Dewantara','Pergerakan & Kemerdekaan','1889–1959','Kepemimpinan teladan: Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani.'],['Mohammad Hatta','Pergerakan & Kemerdekaan','1902–1980','Kemandirian ekonomi kerakyatan berbasis koperasi dan gotong royong.'],['Soedirman','Pergerakan & Kemerdekaan','1916–1950','Konsistensi pengabdian dan keteguhan prinsip menjaga kedaulatan rakyat.'],['Paradigma Subjek Pembangunan','Landasan Pemikiran Gerakan','Strategi 2026–2045','Masyarakat bukan objek bantuan pasif, melainkan subjek penggerak perubahan dari kampungnya sendiri.']];
const MODS=[
  [
    'Filosofi & 6 Nilai RELIGI',
    '5 Menit Baca',
    'Memahami makna Responsif, Edukatif, Loyal, Inovatif, Gotong Royong, dan Inspiratif.',
    `<p>Menjadi seorang kader dan relawan bukan sekadar tentang seberapa sering kita hadir dalam rapat atau seberapa banyak atribut organisasi yang kita kenakan. Lebih dari itu, menjadi kader adalah tentang membawa nilai, akhlak, dan energi perubahan ke tengah masyarakat. Dalam gerakan kita, nilai-nilai tersebut dirangkum dalam sebuah akronim yang menjadi ruh perjuangan sekaligus kompas moral sehari-hari: <b>RELIGI</b>.</p>
    <p>Secara filosofis, keenam nilai ini mencerminkan keseimbangan antara hubungan vertikal kepada Tuhan Yang Maha Esa dan hubungan horizontal kepada sesama manusia serta alam semesta. Iman yang baik harus selalu melahirkan amal sosial yang nyata:</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">1. Responsif (Peka dan Cepat Tanggap)</h3>
    <p>Sikap responsif adalah wujud dari kepekaan hati nurani. Di tengah masyarakat, selalu ada persoalan yang membutuhkan perhatian—mulai dari tetangga yang kesulitan, bencana alam, hingga isu sosial di lingkungan sekitar. Kader yang responsif tidak akan bersikap apatis atau menunggu perintah untuk berbuat baik. Ia memiliki naluri cepat tanggap untuk hadir, mendengar, dan mencari solusi ketika keadaan membutuhkan.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">2. Edukatif (Mencerahkan dan Memberdayakan)</h3>
    <p>Ilmu pengetahuan adalah cahaya. Nilai edukatif mengingatkan kita bahwa setiap kader memikul tanggung jawab moral untuk terus belajar seumur hidup dan membagikan pemahaman yang benar kepada masyarakat. Tugas kita bukan menggurui, melainkan menjadi teman belajar yang mencerahkan agar masyarakat mampu berdiri di atas kaki sendiri.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">3. Loyal (Setia, Amanah, dan Berkomitmen)</h3>
    <p>Dalam filosofi religi, loyalitas tertinggi ditujukan kepada kebenaran dan nilai kemanusiaan. Loyalitas melahirkan integritas dan sifat amanah—yaitu dapat dipercaya baik saat ada yang mengawasi maupun saat sedang sendirian. Kader yang loyal akan memegang teguh komitmen dan konsisten (istiqamah) menuntaskan tanggung jawabnya meskipun dihadapkan pada tantangan.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">4. Inovatif (Kreatif Menjawab Tantangan Zaman)</h3>
    <p>Zaman terus bergerak dengan cepat. Nilai inovatif berakar dari semangat menggunakan akal pikiran yang dianugerahkan Tuhan untuk menciptakan terobosan baru yang membawa kemaslahatan. Kader yang inovatif berani keluar dari zona nyaman, memanfaatkan teknologi, dan merancang pendekatan kreatif agar program kebaikan menjadi lebih relevan bagi generasi muda.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">5. Gotong Royong (Kolaborasi Tanpa Sekat)</h3>
    <p>Tidak ada manusia yang mampu menyelesaikan masalah besar seorang diri. Gotong royong adalah DNA bangsa Indonesia sekaligus inti ajaran saling tolong-menolong dalam kebaikan. Di dalam nilai ini, ego pribadi dilebur menjadi semangat kebersamaan, saling melengkapi kekurangan, dan menghargai perbedaan peran.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">6. Inspiratif (Teladan yang Menggerakkan)</h3>
    <p>Puncak dari pengamalan lima nilai sebelumnya adalah menjadi sosok yang inspiratif. Nasihat terbaik bukanlah yang keluar dari lisan, melainkan dari contoh nyata dan konsistensi perbuatan (uswah hasanah). Kader yang inspiratif memancarkan optimisme dan mampu menyalakan semangat orang-orang di sekitarnya untuk ikut berbuat kebaikan.</p>`
  ],
  [
    'Pemuda & Bonus Demografi 2045',
    '5 Menit Baca',
    'Peran strategis 64,22 juta pemuda Indonesia menyongsong Indonesia Emas 2045.',
    `<p>Saat ini terdapat sekitar <b>64,22 juta pemuda</b> di Indonesia. Artinya, hampir seperempat dari total penduduk bangsa ini berada pada usia produktif yang penuh energi, kreativitas, dan potensi. Fenomena ini dikenal sebagai <b>Bonus Demografi</b>, di mana jumlah penduduk usia produktif (15–64 tahun) jauh lebih besar dibandingkan usia tidak produktif.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">Peluang Emas atau Beban Sosial?</h3>
    <p>Para ahli selalu mengingatkan bahwa <b>bonus demografi tidak otomatis menjadi berkah</b>. Ia ibarat pedang bermata dua:</p>
    <ul class="list-disc pl-5 space-y-1">
      <li><b>Menjadi Peluang Emas</b> apabila jutaan pemuda memiliki pendidikan yang layak, keterampilan yang relevan, kesehatan prima, dan karakter moral yang kuat.</li>
      <li><b>Menjadi Beban Sosial</b> apabila generasi muda tertinggal secara kompetensi, minim literasi, terjebak pengangguran, atau krisis moral seperti judi daring dan apatisme sosial.</li>
    </ul>
    <h3 class="text-base font-bold text-amber-300 pt-2">3 Peran Strategis Kader Pemuda</h3>
    <p>Wajah Indonesia sesungguhnya ada di desa-desa, kelurahan, dan komunitas lokal. Ada tiga peran nyata yang bisa Anda ambil:</p>
    <ol class="list-decimal pl-5 space-y-1">
      <li><b>Penggerak Literasi dan Keterampilan:</b> Ajak teman sebaya terus meningkatkan kapasitas diri—baik literasi digital, bahasa, maupun keterampilan praktis.</li>
      <li><b>Menjaga Kesehatan Mental dan Fisik:</b> Menjadi ruang aman, mengkampanyekan gaya hidup sehat, serta aktif dalam kegiatan positif.</li>
      <li><b>Membangun Kepedulian Sosial Sejak Dini:</b> Pemimpin masa depan ditempa dari kebiasaan peka terhadap masalah sekitar dan terbiasa melayani masyarakat.</li>
    </ol>`
  ],
  [
    'Manajemen Simpul Desa 1-1-1',
    '5 Menit Baca',
    'Tata kelola relawan akar rumput, pemetaan GPS, dan pelaporan akuntabel.',
    `<p>Banyak gerakan sosial yang memiliki niat mulia, tetapi gagal bertahan lama karena lemahnya tata kelola di tingkat akar rumput. Di sinilah konsep <b>Manajemen Simpul Desa 1-1-1</b> hadir sebagai solusi untuk mengikat potensi lokal agar terhubung dalam satu jaringan yang saling menguatkan.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">1. Tata Kelola Relawan</h3>
    <p>Tanpa manajemen yang jelas, kegiatan sering bertumpu pada segelintir orang hingga cepat kelelahan (burnout). Dengan tata kelola yang baik, setiap relawan memiliki peran spesifik sesuai minatnya, regenerasi berjalan lancar, dan koordinasi dengan perangkat desa menjadi lebih profesional.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">2. Pemetaan Berbasis GPS (Data Spasial)</h3>
    <p>Gerakan modern bekerja berbasis data, bukan asumsi. Titik yang perlu dipetakan meliputi: <b>lokasi potensi desa</b> (UMKM, fasilitas pendidikan), <b>titik kebutuhan/kerentanan</b> (daerah rawan bencana, keluarga rentan), serta <b>titik aktivitas relawan</b> agar penyaluran bantuan selalu tepat sasaran dan tidak tumpang tindih.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">3. Pelaporan yang Akuntabel</h3>
    <p>Kepercayaan adalah aset paling mahal dalam dunia kerelawanan. Setiap kegiatan wajib didokumentasikan secara jelas: <b>apa</b> kegiatannya, <b>siapa</b> penerima manfaatnya, <b>kapan dan di mana</b> (koordinat GPS) dilaksanakan, <b>bagaimana</b> hasilnya, serta foto dokumentasi yang relevan.</p>`
  ],
  [
    'Moderasi Beragama & Anti-Hoaks',
    '5 Menit Baca',
    'Menjaga kerukunan lintas iman, budaya, dan literasi digital sehat di masyarakat.',
    `<p>Indonesia berdiri di atas fondasi keberagaman agama, suku, dan budaya. <b>Moderasi beragama</b> adalah cara pandang dan praktik beragama yang mengambil jalan tengah (tawasuth)—tidak ekstrem dan tidak mudah menyalahkan pihak yang berbeda. Orang yang moderat tetap teguh pada keyakinannya sendiri sambil menghormati hak orang lain untuk beribadah dengan tenang.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">4 Indikator Sikap Moderat</h3>
    <ol class="list-decimal pl-5 space-y-1">
      <li><b>Komitmen Kebangsaan:</b> Menerima Pancasila dan konstitusi sebagai kesepakatan bersama.</li>
      <li><b>Toleransi:</b> Memberi ruang dan tidak mengganggu ibadah maupun tradisi orang lain.</li>
      <li><b>Anti-Kekerasan:</b> Menolak penyelesaian konflik dengan intimidasi atau kekerasan fisik.</li>
      <li><b>Ramah Tradisi Lokal:</b> Menghargai budaya lokal selama sejalan dengan nilai kemanusiaan.</li>
    </ol>
    <h3 class="text-base font-bold text-amber-300 pt-2">Literasi Digital: Saring Sebelum Sharing</h3>
    <p>Di era media sosial, ancaman kerukunan sering datang dari <b>hoaks</b> dan ujaran kebencian yang memancing emosi. Biasakan tiga langkah ini sebelum membagikan berita:</p>
    <ul class="list-disc pl-5 space-y-1">
      <li><b>Cek Sumber & Judul:</b> Waspadai judul provokatif atau pesan berantai yang memaksa segera disebarkan.</li>
      <li><b>Bandingkan dengan Media Kredibel:</b> Konfirmasi kebenaran informasi dari minimal dua media terpercaya.</li>
      <li><b>Kendalikan Emosi:</b> Jika sebuah konten membuat Anda sangat marah atau membenci kelompok tertentu, berhentilah sejenak sebelum bereaksi.</li>
    </ul>`
  ],
  [
    'Tanggap Darurat GARDA & SAPA',
    '5 Menit Baca',
    'Prosedur aksi cepat tanggap di berbagai situasi darurat serta perlindungan perempuan dan anak.',
    `<p>Kehadiran seorang kader paling terasa ketika situasi mendesak terjadi. Baik itu bencana alam, warga yang mendadak membutuhkan pertolongan medis atau ambulans, konflik sosial, maupun persoalan kemanusiaan yang tidak bisa menunggu birokrasi berbelit—semuanya membutuhkan respons cepat dan terkoordinasi melalui dua pilar: <b>GARDA</b> dan <b>SAPA</b>.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">Semangat GARDA: Siap Siaga Segala Situasi Cepat Tanggap</h3>
    <p>GARDA bukanlah tim yang hanya bekerja saat banjir atau gempa bumi melanda. <b>GARDA adalah garda terdepan relawan untuk segala kegiatan yang sifatnya cepat tanggap</b> di masyarakat—mulai dari evakuasi kebencanaan, respons cepat warga sakit yang butuh rujukan, pengamanan kegiatan sosial, hingga penanganan masalah lingkungan mendesak.</p>
    <ol class="list-decimal pl-5 space-y-1">
      <li><b>Peka dan Cepat Merespons:</b> Tanggap terhadap laporan warga sekitar dan pengamatan lapangan.</li>
      <li><b>Keselamatan Diri Nomor Satu:</b> Pastikan kondisi Anda aman sebelum menolong orang lain.</li>
      <li><b>Koordinasi Satu Pintu:</b> Lapor kepada perangkat desa/RT/RW, tenaga medis, BPBD, atau tokoh masyarakat setempat.</li>
      <li><b>Asesmen Cepat Berbasis Kebutuhan:</b> Pastikan bantuan sesuai kebutuhan mendesak di lapangan.</li>
    </ol>
    <h3 class="text-base font-bold text-amber-300 pt-2">Semangat SAPA: Perlindungan Perempuan dan Anak</h3>
    <p>Dalam setiap situasi darurat maupun kehidupan sehari-hari, perempuan dan anak adalah kelompok yang paling rentan. Setiap kader wajib memperhatikan prinsip perlindungan (safeguarding):</p>
    <ul class="list-disc pl-5 space-y-1">
      <li><b>Menciptakan Ruang Aman:</b> Memisahkan area istirahat yang layak, penerangan cukup di fasilitas umum, dan pendampingan trauma healing untuk anak.</li>
      <li><b>Menjaga Etika & Privasi:</b> Tidak menyebarkan foto atau identitas korban/anak di media sosial tanpa izin yang pantas.</li>
      <li><b>Peka Tanda Kekerasan:</b> Segera lakukan pendampingan awal yang tenang dan laporkan ke layanan perlindungan resmi jika melihat indikasi kekerasan atau penelantaran.</li>
    </ul>`
  ],
  [
    'Kewirausahaan Sosial & UMKM',
    '5 Menit Baca',
    'Inkubasi bisnis pemuda 12 minggu dan pemberdayaan potensi ekonomi desa.',
    `<p>Untuk jangka panjang, tidak ada pemberdayaan yang lebih bermartabat selain <b>kemandirian ekonomi</b>. <b>Kewirausahaan sosial</b> (social entrepreneurship) mengajak pemuda menggunakan prinsip bisnis untuk memecahkan persoalan sosial di sekitarnya—tetap mencari keuntungan agar usaha berkelanjutan, namun tujuan utamanya adalah dampak sosial bagi masyarakat.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">Mengolah Potensi Lokal</h3>
    <p>Kunci utama usaha berbasis desa adalah <b>berhenti menjual bahan mentah saja</b>. Dengan mengolah hasil pertanian, kerajinan, atau kuliner lokal menjadi produk bernilai tambah dengan kemasan higienis dan cerita merek yang menarik, nilai jualnya akan berlipat ganda dan membuka lapangan kerja di kampung halaman sendiri.</p>
    <h3 class="text-base font-bold text-amber-300 pt-2">Peta Jalan Inkubasi Bisnis 12 Minggu</h3>
    <ul class="list-disc pl-5 space-y-1">
      <li><b>Minggu 1–3 (Validasi Ide):</b> Mengidentifikasi masalah nyata dan menguji kebutuhan calon pembeli.</li>
      <li><b>Minggu 4–6 (Model Usaha & Produk):</b> Menghitung modal, harga pokok produksi, dan merancang kemasan serta branding.</li>
      <li><b>Minggu 7–9 (Pemasaran Digital):</b> Memanfaatkan media sosial, katalog digital, dan marketplace untuk menjangkau pasar luas.</li>
      <li><b>Minggu 10–12 (Evaluasi & Kolaborasi):</b> Disiplin memisahkan uang pribadi dan usaha, serta membangun kemitraan antar-simpul desa.</li>
    </ul>`
  ]
];
const QZ=[{q:'Apa prinsip utama RELIGI dalam memandang posisi masyarakat dalam pembangunan?',o:['Masyarakat sebagai objek penerima bantuan semata','Masyarakat adalah subjek pembangunan, bukan objek','Pembangunan hanya tugas pemerintah pusat'],a:1,e:'Masyarakat adalah subjek pembangunan, bukan objek.'},{q:'Lembaga di bawah RELIGI yang fokus pada tanggap darurat cepat dan ketertiban lapangan adalah...',o:['SAPA RELIGI','GARDA RELIGI','RELIGI Berbudaya'],a:1,e:'GARDA RELIGI: Gerakan Aksi–Reaksi Cepat Tanggap Darurat.'}];
const GM=[],GMH=`<div class="p-4 rounded-xl bg-slate-50 border space-y-1"><p data-k="gm1t" class="text-xs font-bold text-teal-700">Misi 1: Transparansi Keuangan</p><p data-k="gm1d" class="text-xs">Semua donasi publik masuk ke satu rekening resmi Yayasan dan diterbitkan kuitansi bernomor seri.</p></div><div class="p-4 rounded-xl bg-slate-50 border space-y-1"><p data-k="gm2t" class="text-xs font-bold text-sky-300">Misi 2: Sinergi Akar Rumput</p><p data-k="gm2d" class="text-xs">Setiap program CSR dan pengaduan warga dipetakan berbasis GPS agar tepat sasaran.</p></div>`;
const SCN=[{q:'Studi Kasus: Banjir Lokal di Desa Binaan — Hujan deras menyebabkan genangan di 2 RW desa simpul Anda. Langkah kolaboratif paling tepat sesuai standar RELIGI adalah:',o:['Aktifkan GARDA RELIGI, kunci titik GPS warga rentan, dan koordinasi dapur umum bersama aparat desa.'],a:0,e:'Tepat! Koordinasi GARDA RELIGI + pemetaan GPS warga terdampak adalah langkah terukur.'}];
const QS={qz:QZ,gm:GM,sc:SCN},SC={};
function rq(id){$('#'+id).innerHTML=QS[id].map((x,i)=>`<div class="p-3 border rounded-xl space-y-2"><p class="font-bold text-sm">${i+1}. ${x.q}</p>${x.o.map((o,j)=>`<button class="btn2 w-full text-left" onclick="qa(this,'${id}',${i},${j})">${o}</button>`).join('')}<p class="text-xs hidden"></p></div>`).join('')+`<p id="${id}s" class="text-sm font-bold text-sky-300"></p>`}
function qa(b,id,i,j){const bx=b.parentElement;if(bx.dataset.d)return;bx.dataset.d=1;const A=QS[id][i],ok=j===A.a,bs=bx.querySelectorAll('button');bs[A.a].style.background='#059669';if(!ok)bs[j].style.background='#be123c';const p=bx.lastElementChild;p.className='text-xs';p.textContent=(ok?'✓ Benar. ':'✗ Kurang tepat. ')+A.e;SC[id]=(SC[id]||0)+(ok?1:0);$('#'+id+'s').textContent=`Skor: ${SC[id]} / ${QS[id].length}`}
function resetSim(){Object.keys(SC).forEach(k=>delete SC[k]);['qz','sc'].forEach(rq);$('#gm').innerHTML=GMH;applySite()}
let DM=[];try{DM=JSON.parse(localStorage.getItem('rm')||'[]')}catch{}
function openMod(i){
  const m=MODS[i]; if(!m)return;
  $('#mm-time').textContent=`Modul ${String(i+1).padStart(2,'0')} • ${m[1]}`;
  $('#mm-title').textContent=m[0];
  $('#mm-body').innerHTML=m[3]||`<p>${esc(m[2])}</p>`;
  const done=DM.includes(i);
  const btn=$('#mm-done-btn');
  btn.className=done?'btn2':'btn';
  btn.textContent=done?'✓ Sudah Selesai (Batalkan)':'Tandai Selesai Membaca';
  btn.onclick=()=>{tm(i);openMod(i)};
  $('#mod-modal').classList.remove('hidden');
  document.body.style.overflow='hidden';
}
function mods(){
  $('#mg').innerHTML=MODS.map((m,i)=>`
    <div class="card p-4 space-y-2.5 flex flex-col">
      <span class="text-xs text-sky-300 font-bold">${m[1]}</span>
      <h3 data-k="mt${i}" class="font-bold">${String(i+1).padStart(2,'0')}. ${m[0]}</h3>
      <p data-k="md${i}" class="text-xs text-slate-600 flex-1">${m[2]}</p>
      <div class="flex gap-2 pt-1">
        <button class="btn flex-1 text-xs" onclick="openMod(${i})">📖 Baca Materi</button>
        <button class="${DM.includes(i)?'btn':'btn2'} text-xs shrink-0" onclick="tm(${i})">${DM.includes(i)?'✓ Selesai':'Tandai'}</button>
      </div>
    </div>`).join('');
  $('#hp').textContent=`${DM.length}/${MODS.length} Modul Selesai`;
  $('#mp').textContent=`Progres: ${DM.length} dari ${MODS.length} Modul Selesai`;
  applySite();
}
function tm(i){DM=DM.includes(i)?DM.filter(x=>x!==i):[...DM,i];try{localStorage.setItem('rm',JSON.stringify(DM))}catch{}mods()}
function hf(c){$('#hg').innerHTML=HIST.filter(h=>c==='all'||h[1]===c).map(h=>{const i=HIST.indexOf(h);return`<div class="card p-4 space-y-1"><span class="text-xs text-sky-300 font-bold">${h[2]} • ${h[1]}</span><h4 data-k="hn${i}" class="font-bold">${h[0]}</h4><p data-k="hl${i}" class="text-xs text-slate-600">${h[3]}</p></div>`}).join('');applySite()}
const STAT=[['Pemuda Usia 16–30 Thn','64,22 Juta','BPS, Statistik Pemuda Indonesia 2024'],['Usia Produktif','70,72%','BPS, Sensus Penduduk (SP2020)'],['Penetrasi Internet Gen Z','87,8%','APJII, Survei Penetrasi Internet 2025'],['Target Indonesia Emas','2045','Dipimpin generasi hari ini (±19 tahun lagi)']];
const NILAI=[['R','Responsif','Tanggap Kebutuhan','Tanggap terhadap kebutuhan masyarakat dan dinamika zaman di lapangan.'],['E','Edukatif','Budaya Belajar','Mendorong literasi, kapasitas, dan pembelajaran sepanjang hayat.'],['L','Loyal','Kepada Bangsa','Kesetiaan pada bangsa, negara, dan pelayanan tulus kepada masyarakat.'],['I','Inovatif','Solusi Maju','Menciptakan solusi kreatif, adaptif digital, dan peluang kemajuan.'],['G','Gotong Royong','Kekuatan Utama','Kebersamaan dan tanggung jawab kolektif sebagai fondasi membangun negeri.'],['I','Inspiratif','Pemimpin Muda','Melahirkan pemimpin muda berakhlak, berdampak, dan berintegritas tinggi.']];
const MISI=[['Sosial Berdampak','Kegiatan sosial langsung yang tanggap terhadap kebutuhan masyarakat.'],['Pendidikan & Literasi','Peningkatan kapasitas, literasi digital, beasiswa, dan rumah belajar gratis.'],['Toleransi & Kebhinekaan','Memperkuat persatuan serta harmoni lintas agama dan budaya.'],['Potensi Lokal','Pemberdayaan berbasis kearifan budaya dan aset kemandirian desa.'],['Pemuda Inovatif','Mendorong pemuda kreatif, produktif, dan berdaya saing global.'],['Jaringan Kolaborasi','Sinergi pembangunan daerah dan nasional lintas sektor.'],['Kepemimpinan Berintegritas & Melayani','Melahirkan pemimpin muda berakhlak, responsif, jujur, amanah, dan disiplin.']];
const PILAR=[['01. RELIGI Peduli','Sosial, kebencanaan, kesehatan, bedah rumah & Dapur Rakyat Jumat Berkah.'],['02. RELIGI Cerdas','Rumah Belajar, beasiswa kuliah, literasi digital & kepemimpinan.'],['03. RELIGI Harmoni','Moderasi beragama, Kemah Kebangsaan lintas iman & anti-hoaks.'],['04. RELIGI Berbudaya','Festival budaya, digitalisasi bahasa daerah & Satu Desa Satu Karya.'],['05. RELIGI Kreatif','UMKM & ekonomi kreatif, inkubasi bisnis 12 minggu, desa wisata & ekonomi digital.']];
const LEMB=[['01. GARDA RELIGI','Gerakan Aksi–Reaksi Cepat Tanggap Darurat & penggerak ketertiban lapangan.'],['02. SAPA RELIGI','Satuan Aksi Pemberdayaan Perempuan, Parenting & Perlindungan Anak/Kelompok Rentan.']];
const BUD=[['01. Gotong Royong','Tanggung jawab kolektif membangun negeri.'],['02. Musyawarah & Mufakat','Dialog terbuka & keputusan bersama.'],['03. Kebhinekaan & Toleransi','Bhinneka Tunggal Ika lintas keyakinan & budaya.'],['04. Kearifan Lokal','Tradisi, bahasa daerah & cerita rakyat.'],['05. Kepedulian & Solidaritas','Voluntarisme, filantropi & sedekah bumi.'],['06. Religiusitas & Akhlak Mulia','Jujur, amanah, disiplin & berintegritas.'],['07. Budaya Inovasi & Kreativitas','Berakar budaya lokal untuk daya saing global.']];
const ROAD=[['Tahap 1 (Bulan 0–6) — Konsolidasi','Pengurus pusat–wilayah–daerah, rekrutmen relawan, diklat dasar. Target awal: 100 simpul & 2.000 relawan.'],['Tahap 2 (Bulan 7–18) — Penguatan Program','Program sosial, pendidikan & pengembangan komunitas. Target: 500 simpul & 100 Rumah RELIGI.'],['Tahap 3 (Bulan 19–36) — Ekspansi Jaringan','Kolaborasi nasional, Festival Pemuda Inspirasi & platform digital di 38 provinsi.'],['Tahap 4 (Tahun Ke-4 →) — Kaderisasi Pemimpin','Sekolah Kepemimpinan RELIGI, inkubator tokoh muda daerah & jejaring kebangsaan.']];
const ek=(k,t,c,g)=>`<${g||'p'} data-k="${k}" class="${c||''}">${t}</${g||'p'}>`;
function buildHome(){const c=(h)=>`<div class="card p-5 space-y-3">${h}</div>`,L=(a,k,c2)=>a.map((x,i)=>`<div class="p-3 rounded-xl bg-slate-50 border">${ek(k+i+'t',x[0],'font-bold text-sm')}${ek(k+i+'d',x[1],'text-xs text-slate-600 '+(c2||''))}</div>`).join('');
$('#hx').innerHTML=`<div id="htv"></div>
<div class="grid grid-cols-2 lg:grid-cols-4 gap-4">${STAT.map((x,i)=>`<div class="card p-5"><p class="text-xs font-semibold uppercase text-slate-500">${x[0]}</p><p class="text-3xl font-extrabold text-sky-300 mt-1">${x[1]}</p><p class="text-xs text-slate-500 mt-1">${x[2]}</p></div>`).join('')}</div>
${c(`<span class="text-xs font-bold uppercase text-teal-700">Makna Filosofis RELIGI</span>${ek('nv_h','Enam Huruf, Enam Nilai Kompas Gerakan','text-xl font-extrabold','h2')}<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">${NILAI.map((x,i)=>`<div class="p-4 rounded-xl bg-slate-50 border"><div class="flex items-center gap-3 mb-2"><span class="w-9 h-9 rounded-lg bg-blue-600 text-white font-extrabold flex items-center justify-center">${x[0]}</span><div>${ek('nv'+i+'t',x[1],'font-bold text-sm')}<p class="text-xs text-teal-700 font-medium">${x[2]}</p></div></div>${ek('nv'+i+'d',x[3],'text-xs text-slate-600')}</div>`).join('')}</div>`)}
<div class="grid lg:grid-cols-2 gap-5">${c(`<div class="flex justify-between"><div><span class="text-xs font-bold uppercase text-teal-700">Kompas Organisasi</span>${ek('vm_h','Visi & 7 Misi Utama','text-xl font-extrabold','h2')}</div><span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-50 border h-fit">2026–2029</span></div><div class="p-4 rounded-2xl bg-slate-50 border"><p class="text-[11px] font-bold uppercase text-teal-700">Visi Gerakan</p>${ek('vm_v','"Menjadi lembaga yang berorientasi pada gerakan ke-relawan-an, kolaborasi sosial dan pemberdayaan berkelanjutan guna mewujudkan Indonesia yang mandiri, religius, nasionalis, inovatif, kreatif dan inspiratif."','text-sm')}</div><p class="text-xs font-extrabold uppercase text-slate-500">7 Misi Strategis</p>${MISI.map((x,i)=>`<div class="flex gap-3 p-2.5 rounded-xl bg-slate-50 border"><span class="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">0${i+1}</span><p class="text-xs"><b data-k="ms${i}t">${x[0]}:</b> <span data-k="ms${i}d">${x[1]}</span></p></div>`).join('')}`)}
${c(`<span class="text-xs font-bold uppercase text-sky-300">5 Pilar Aksi & Dua Lembaga</span>${ek('pl_h','Program Kerja & Penguatan Struktur','text-xl font-extrabold','h2')}<div class="grid sm:grid-cols-2 gap-3">${L(PILAR,'pl')}</div><div class="grid sm:grid-cols-2 gap-3">${L(LEMB,'lb')}</div>`)}</div>
<div class="grid lg:grid-cols-2 gap-5">${c(`${ek('bd_h','7 Pilar Utama Berakar Budaya Indonesia','font-extrabold text-lg','h3')}<div class="grid sm:grid-cols-2 gap-2">${L(BUD,'bd')}</div>`)}${c(`${ek('rd_h','Roadmap 4 Tahap Gerakan RELIGI','font-extrabold text-lg','h3')}${L(ROAD,'rd')}`)}</div>`}
function buildStatic(){buildHome();const mk=(id,h)=>{const e=document.createElement('section');e.id='t-'+id;e.className='tab space-y-5';e.innerHTML=h;$('main').append(e)};
mk('hist',`<div><span class="text-xs font-bold uppercase text-teal-700">Sejarah & Keteladanan Bangsa</span><h2 data-k="hs_h" class="text-2xl font-extrabold">Jejak Pergerakan & Teladan Pemimpin Bangsa</h2><p data-k="hs_d" class="text-sm text-slate-600">Mempelajari kesinambungan semangat kebangkitan nasional, nilai keislaman & kebangsaan, serta landasan pemikiran pemberdayaan masyarakat.</p></div><div class="grid md:grid-cols-4 gap-3">${[['1908','Kebangkitan Nasional','Kesadaran kolektif pemuda & terpelajar memajukan pendidikan serta martabat bangsa.'],['1928','Sumpah Pemuda','Ikatan persatuan satu tanah air, satu bangsa, dan satu bahasa Indonesia.'],['1945','Proklamasi & Pancasila','Kemandirian bangsa berlandaskan Ketuhanan, Kemanusiaan, Persatuan, Musyawarah & Keadilan Sosial.'],['2026–2045','Gerakan Simpul & Emas 2045','Transformasi relawan menjadi gerakan akar rumput yang melayani, belajar, dan memimpin.']].map((x,i)=>`<div class="card p-4"><b class="text-sky-300">${x[0]}</b><h3 data-k="tl${i}" class="font-bold">${x[1]}</h3><p data-k="tld${i}" class="text-xs text-slate-600">${x[2]}</p></div>`).join('')}</div><div class="flex gap-2 flex-wrap items-center"><h3 class="font-extrabold mr-2">Tokoh Inspirasi & Pemikir Pemberdayaan</h3><button class="btn" onclick="hf('all')">Semua</button><button class="btn2" onclick="hf('Pergerakan & Kemerdekaan')">Pergerakan & Kemerdekaan</button><button class="btn2" onclick="hf('Landasan Pemikiran Gerakan')">Landasan Pemikiran</button></div><div id="hg" class="grid md:grid-cols-3 gap-4"></div>`);
mk('acad','<div class="flex flex-wrap justify-between items-center gap-3"><div><span class="text-xs font-bold uppercase text-teal-700">Akademi Kader RELIGI</span><h2 data-k="ak_h" class="font-extrabold text-2xl">Modul Pembelajaran & Kaderisasi</h2><p data-k="ak_d" class="text-sm text-slate-600">Selesaikan modul pembelajaran untuk menguatkan kapasitas relawan sekaligus melengkapi prasyarat sertifikat kader.</p></div><span id="mp" class="btn2"></span></div><div id="mg" class="grid md:grid-cols-3 gap-4"></div>');
mk('sim','<div class="flex justify-between"><div><span class="text-xs font-bold uppercase text-teal-700">Evaluasi Wawasan</span><h2 class="font-extrabold text-xl">Kuis Nilai & Strategi RELIGI</h2></div><button class="btn2 h-fit" onclick="resetSim()">Ulangi Permainan</button></div><div class="grid lg:grid-cols-2 gap-5"><div class="card p-5 space-y-3"><div id="qz" class="space-y-3"></div></div><div class="card p-5 space-y-3"><span class="text-xs font-bold uppercase text-sky-300">Tantangan Simulasi</span><h3 class="font-extrabold">Simulasi Pengambilan Keputusan Simpul</h3><div id="sc" class="space-y-3"></div></div></div><div class="card p-5 space-y-3"><span class="text-xs font-bold uppercase text-teal-700">Permainan Edukatif</span><h3 class="font-extrabold">Misi Ketepatan Prinsip Gerakan (5 Pilar & Pagar Integritas)</h3><div id="gm" class="grid md:grid-cols-2 gap-3"></div></div>')}

build();hf('all');mods();resetSim();calc();go('home');load().then(()=>{const q=new URLSearchParams(location.search).get('kta');if(q){go('member');$('#kq').value=q;ktaFind()}});

// ===== KUNCI JABATAN (KADER RELAWAN) & LEVEL (PRATAMA) + TOOLTIP =====
function lockField(form, fieldName, lockedValue, tipText, noteText) {
  const sel = form.querySelector(`select[name="${fieldName}"]`);
  if (!sel) return;
  sel.value = lockedValue;
  sel.setAttribute('disabled', 'disabled');
  sel.classList.add('opacity-80', 'cursor-not-allowed');
  let hidden = form.querySelector(`input[name="${fieldName}"][type="hidden"]`);
  if (!hidden) {
    hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.name = fieldName;
    hidden.value = lockedValue;
    form.appendChild(hidden);
  } else {
    hidden.value = lockedValue;
  }
  const label = sel.closest('label');
  sel.title = tipText;
  if (label) {
    label.title = tipText;
    if (!label.querySelector(`.lock-note-${fieldName}`)) {
      const note = document.createElement('span');
      note.className = `lock-note-${fieldName} block text-[11px] font-normal text-amber-300/90 mt-1`;
      note.textContent = noteText;
      label.appendChild(note);
    }
  }
}
function lockNewMemberDefaults() {
  const form = document.querySelector('form[data-kind="member"]');
  if (!form) return;
  lockField(
    form, 'role', 'Kader Relawan',
    'Pendaftaran awal hanya dibuka untuk peran Kader Relawan. Perubahan jabatan/penugasan ke Koordinator atau Pengurus ditentukan oleh Admin.',
    '🔒 Pendaftaran awal hanya dibuka untuk jabatan Kader Relawan.'
  );
  lockField(
    form, 'level', 'Kader Pratama (Relawan Pemula)',
    'Semua pendaftar baru wajib memulai dari level Kader Pratama (Relawan Pemula). Peningkatan ke level Kader Madya atau Utama dilakukan dan diverifikasi oleh Admin.',
    '🔒 Terkunci otomatis di level pertama. Kenaikan level diverifikasi oleh Admin.'
  );
}
lockNewMemberDefaults();

// ===== FITUR EDIT JABATAN & LEVEL KADER DI SUPER ADMIN =====
const ROLE_OPTIONS = [
  'Kader Relawan','Koordinator Simpul Desa/Kelurahan','Pengurus Daerah (Kab/Kota)',
  'Pengurus Wilayah (Provinsi)','Pengurus Pusat','Anggota GARDA RELIGI','Anggota SAPA RELIGI'
];
const LEVEL_OPTIONS = [
  'Kader Pratama (Relawan Pemula)','Kader Madya (Penggerak Simpul)','Kader Utama (Pemimpin Muda)'
];
function openEditMember(id) {
  const r = R.find(x => x.id === id);
  if (!r) return;
  let modal = document.getElementById('adm-edit-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'adm-edit-modal';
    modal.className = 'fixed inset-0 z-[4000] bg-black/70 flex items-center justify-center p-4';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="card modal p-5 w-full max-w-md space-y-4 border border-amber-300/30">
      <div class="flex justify-between items-center">
        <h3 class="font-extrabold text-base">Edit Jabatan & Level Kader</h3>
        <button type="button" class="btn2 text-xs" onclick="document.getElementById('adm-edit-modal').remove()">✕</button>
      </div>
      <div class="text-xs text-slate-300">
        <b class="text-white text-sm">${esc(r.data.name)}</b><br>
        No. KTA: <span class="font-mono text-sky-300">${esc(r.code)}</span>
      </div>
      <label class="block text-xs font-bold">Peran / Jabatan
        <select id="ed-role" class="inp mt-1">${ROLE_OPTIONS.map(o => `<option value="${esc(o)}" ${o === r.data.role ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>
      </label>
      <label class="block text-xs font-bold">Jenjang / Level Kader
        <select id="ed-level" class="inp mt-1">${LEVEL_OPTIONS.map(o => `<option value="${esc(o)}" ${o === r.data.level ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>
      </label>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" class="btn2" onclick="document.getElementById('adm-edit-modal').remove()">Batal</button>
        <button type="button" class="btn" onclick="saveEditMember(${r.id})">Simpan Perubahan</button>
      </div>
    </div>`;
}
async function saveEditMember(id) {
  const role = document.getElementById('ed-role').value;
  const level = document.getElementById('ed-level').value;
  try {
    await api('/api/admin?action=updateMember', { id, role, level });
    document.getElementById('adm-edit-modal').remove();
    toast('Jabatan & level kader berhasil diperbarui.');
    await load();
    modList();
  } catch (x) {
    toast(x.message, 1);
  }
}

// ===== FITUR BERITA OTOMATIS (PENDIDIKAN & SOSIAL) =====
async function loadAutoNews() {
  const sec = document.getElementById('t-news');
  if (!sec) return;
  let box = document.getElementById('auto-news-wrap');
  if (!box) {
    box = document.createElement('div');
    box.id = 'auto-news-wrap';
    box.className = 'card p-5 space-y-4 mt-5';
    box.innerHTML = `
      <div class="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-3">
        <div>
          <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 uppercase tracking-wider">Update Otomatis</span>
          <h3 class="font-extrabold text-lg mt-1">Kabar Pendidikan & Sosial Indonesia</h3>
          <p class="text-xs text-slate-500">Berita terkurasi otomatis dari berbagai media nasional seputar pendidikan, literasi, beasiswa, relawan, dan aksi sosial.</p>
        </div>
        <button type="button" class="btn2 text-xs" onclick="loadAutoNews()">↻ Muat Ulang</button>
      </div>
      <div id="auto-news-list" class="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        <p class="text-xs text-slate-500">Memuat berita pendidikan & sosial terbaru…</p>
      </div>`;
    sec.appendChild(box);
  }
  const listEl = document.getElementById('auto-news-list');
  try {
    const res = await fetch('/api/news-feed');
    const data = await res.json();
    const items = data.items || [];
    if (!items.length) {
      listEl.innerHTML = '<p class="text-xs text-slate-500">Belum ada berita terbaru saat ini.</p>';
      return;
    }
    listEl.innerHTML = items.map(item => {
      const tgl = item.pubDate ? new Date(item.pubDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
      return `
        <a href="${esc(item.link)}" target="_blank" rel="noopener" class="p-4 rounded-xl bg-slate-50 border hover:border-sky-400 transition flex flex-col justify-between gap-2 group">
          <div class="space-y-1.5">
            <div class="flex justify-between items-center gap-2 text-[10px]">
              <span class="font-bold px-2 py-0.5 rounded bg-slate-900 text-sky-300">${esc(item.source)}</span>
              <span class="text-slate-500">${esc(tgl)}</span>
            </div>
            <h4 class="font-bold text-sm leading-snug group-hover:text-sky-400 transition">${esc(item.title)}</h4>
          </div>
          <span class="text-[11px] font-bold text-teal-600">Baca di sumber asli →</span>
        </a>`;
    }).join('');
  } catch {
    listEl.innerHTML = '<p class="text-xs text-rose-500">Gagal memuat berita otomatis. Silakan coba lagi nanti.</p>';
  }
}
loadAutoNews();

// ===== VIDEO BAWAAN SEMENTARA RELIGI TV (PENDIDIKAN & SOSIAL) =====
const DEFAULT_TV = [
  {
    title: 'Ina Liem: Realitas Pendidikan Indonesia & Masa Depan Generasi Muda',
    category: 'Edukasi Kader',
    url: 'https://www.youtube.com/watch?v=BQG4nMsDPMA',
    desc: 'Diskusi mendalam tentang tantangan, arah, dan masa depan pendidikan Indonesia.'
  },
  {
    title: 'Prof. Bagus Muljadi: Riset, Pendidikan & Membangun Narasi Bangsa',
    category: 'Podcast Pemuda',
    url: 'https://www.youtube.com/watch?v=hvoHdMR1XRI',
    desc: 'Obrolan mengenai riset, pendidikan tinggi, dan logika sains untuk kemajuan bangsa.'
  },
  {
    title: 'Najwa Shihab: Peran Pemuda & Gerakan Sosial untuk Perubahan Indonesia',
    category: 'Kajian & Inspirasi',
    url: 'https://www.youtube.com/watch?v=xY7k0_p6m3U',
    desc: 'Inspirasi kolaborasi dan kepedulian sosial generasi muda bagi lingkungan sekitar.'
  },
  {
    title: 'Ina Liem & Dr. Itje Chodidjah: Evaluasi Reformasi Pendidikan',
    category: 'Kajian & Inspirasi',
    url: 'https://www.youtube.com/watch?v=iqPYsfGx89A',
    desc: 'Pembahasan persoalan kurikulum, kebijakan, dan masa depan belajar anak Indonesia.'
  },
  {
    title: 'Prof. Bagus Muljadi: Bicara Akar Masalah Sosial & Pendidikan Indonesia',
    category: 'Kajian & Inspirasi',
    url: 'https://www.youtube.com/watch?v=6a5iKGEmhLE',
    desc: 'Pembahasan tajam tentang akar persoalan pendidikan, budaya daerah, dan tanggung jawab generasi muda.'
  },
  {
    title: 'Kisah Inspiratif Relawan & Aktivis Sosial Menggerakkan Kebaikan',
    category: 'Liputan Kegiatan',
    url: 'https://www.youtube.com/watch?v=7mX1zQ5jG5Y',
    desc: 'Potret aksi nyata kerelawanan dan solidaritas sosial di tengah masyarakat Indonesia.'
  }
];
function renderDefaultTV() {
  const listEl = document.getElementById('l-tv');
  const homeTv = document.getElementById('htv');
  const hasRealTv = R.some(r => r.status === 'approved' && r.kind === 'tv');
  if (hasRealTv) return;
  const cardsHtml = DEFAULT_TV.map(v => tvCard({ data: v })).join('');
  if (listEl) listEl.innerHTML = cardsHtml;
  if (homeTv) {
    homeTv.innerHTML = `
      <div class="card p-5 space-y-4 border-2 border-rose-500/40">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <div>
            <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-600 text-white uppercase tracking-wider">● On Air — Highlight</span>
            <h2 class="text-xl font-extrabold mt-1">RELIGI TV • Tayangan Pendidikan & Sosial</h2>
          </div>
          <button class="btn" onclick="go('tv')">Lihat Semua Video →</button>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${cardsHtml}</div>
      </div>`;
  }
}
const _origRenderTV = render;
render = function () {
  _origRenderTV();
  renderDefaultTV();
};

// ===== AKSES TERSEMBUNYI: LOGIN PORTAL & SUPER ADMIN =====
(function () {
  const params = new URLSearchParams(location.search);
  if (params.get('admin') === '1') setTimeout(() => openAdmin(), 400);
  if (params.get('portal') === '1') setTimeout(() => openCoord(), 400);

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'x') {
      e.preventDefault();
      openAdmin();
    }
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      openCoord();
    }
  });

  let taps = 0, tapTimer;
  const foot = document.getElementById('foot-secret');
  if (foot) {
    foot.addEventListener('click', () => {
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => (taps = 0), 1500);
      if (taps >= 5) {
        taps = 0;
        if (confirm('Buka Super Admin?\n(Pilih Batal untuk Login Portal Koordinator)')) {
          openAdmin();
        } else {
          openCoord();
        }
      }
    });
  }
})();
// ===== KOLABORASI MARKETPLACE LOKAL + PENCARIAN MARKETPLACE EKSTERNAL SESUAI DOMISILI =====
function formatWaLink(phone, product, price, region) {
  let clean = String(phone || '').replace(/\D/g, '');
  if (clean.startsWith('0')) clean = '62' + clean.slice(1);
  if (!clean.startsWith('62') && clean.length > 8) clean = '62' + clean;
  const msg = `Halo Kak, saya sesama kader RELIGI. Saya tertarik dengan produk *${product}* (${rp(price)}) dari wilayah *${region || '-'}* yang ada di Marketplace Portal RELIGI. Apakah masih tersedia?`;
  return `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`;
}

function initMarketFilterBar() {
  const sec = document.getElementById('t-market');
  if (!sec || document.getElementById('mkt-filter-bar')) return;

  const list = document.getElementById('l-market');
  if (!list) return;

  const bar = document.createElement('div');
  bar.id = 'mkt-filter-bar';
  bar.className = 'card p-4 mb-4 space-y-3 border border-emerald-500/30';
  bar.innerHTML = `
    <div class="grid sm:grid-cols-3 gap-3 items-end">
      <label class="block text-xs font-bold sm:col-span-2">
        Cari Produk / Jasa
        <input id="mkt-q" type="text" class="inp mt-1" placeholder="Ketik nama barang, kuliner, alat, atau jasa…" oninput="renderMarketEnhanced()">
      </label>
      <label class="block text-xs font-bold">
        Domisili / Kota (Ketik atau Pilih)
        <input id="mkt-city" list="mkt-city-list" type="text" class="inp mt-1" placeholder="Contoh: Bandung, Surabaya…" oninput="renderMarketEnhanced()">
        <datalist id="mkt-city-list"></datalist>
      </label>
    </div>
    <div id="mkt-external-box" class="pt-3 border-t border-white/10 space-y-2">
      <p class="text-[11px] font-bold text-sky-300">🌐 Cari juga di Marketplace Lain & Iklan Internet (Sesuai Domisili):</p>
      <div class="flex flex-wrap gap-2" id="mkt-ext-links"></div>
    </div>
  `;
  list.parentElement.insertBefore(bar, list);
}

function updateExternalMarketLinks(query, city) {
  const box = document.getElementById('mkt-ext-links');
  if (!box) return;

  const q = (query || '').trim();
  const c = (city || '').trim();
  const combined = [q, c].filter(Boolean).join(' ').trim();

  if (!combined) {
    box.innerHTML = `<span class="text-[11px] text-slate-400">Ketik nama barang dan/atau domisili di atas untuk memunculkan tautan pencarian Tokopedia, Shopee & Google Shopping.</span>`;
    return;
  }

  const encAll = encodeURIComponent(combined);
  const encQ = encodeURIComponent(q || 'produk lokal');
  const encCity = encodeURIComponent(c);

  const tokpedUrl = `https://www.tokopedia.com/search?st=product&q=${encAll}`;
  const shopeeUrl = `https://shopee.co.id/search?keyword=${encAll}`;
  const gShopUrl = `https://www.google.com/search?tbm=shop&q=${encAll}`;
  const gMapsUrl = `https://www.google.com/maps/search/${encQ}${c ? '+di+' + encCity : ''}`;

  box.innerHTML = `
    <a href="${tokpedUrl}" target="_blank" rel="noopener" class="btn2 text-xs px-3 py-1.5 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white">🛒 Tokopedia (${esc(c || 'Semua')})</a>
    <a href="${shopeeUrl}" target="_blank" rel="noopener" class="btn2 text-xs px-3 py-1.5 border border-orange-500/40 text-orange-300 hover:bg-orange-600 hover:text-white">🛍 Shopee (${esc(c || 'Semua')})</a>
    <a href="${gShopUrl}" target="_blank" rel="noopener" class="btn2 text-xs px-3 py-1.5 border border-sky-500/40 text-sky-300 hover:bg-sky-600 hover:text-white">🔍 Google Shopping / Iklan</a>
    <a href="${gMapsUrl}" target="_blank" rel="noopener" class="btn2 text-xs px-3 py-1.5 border border-amber-500/40 text-amber-300 hover:bg-amber-600 hover:text-white">📍 Toko Terdekat di Peta</a>
  `;
}

function renderMarketEnhanced() {
  const listEl = document.getElementById('l-market');
  if (!listEl) return;

  initMarketFilterBar();

  const allMarket = R.filter(r => r.status === 'approved' && r.kind === 'market');
  const dataList = document.getElementById('mkt-city-list');

  // Isi saran kota otomatis dari produk kader yang sudah terdaftar
  if (dataList) {
    const cities = [...new Set(allMarket.map(r => (r.data.region || '').trim()).filter(Boolean))].sort();
    dataList.innerHTML = cities.map(c => `<option value="${esc(c)}"></option>`).join('');
  }

  const q = (document.getElementById('mkt-q')?.value || '').trim().toLowerCase();
  const selectedCity = (document.getElementById('mkt-city')?.value || '').trim().toLowerCase();

  // Perbarui tautan pencarian eksternal sesuai kata kunci & domisili
  updateExternalMarketLinks(
    document.getElementById('mkt-q')?.value || '',
    document.getElementById('mkt-city')?.value || ''
  );

  const filtered = allMarket.filter(r => {
    const region = (r.data.region || '').trim().toLowerCase();
    const matchCity = !selectedCity || region.includes(selectedCity);
    const text = `${r.data.product || ''} ${r.data.desc || ''} ${region}`.toLowerCase();
    const matchQ = !q || text.includes(q);
    return matchCity && matchQ;
  });

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-slate-50 border border-white/10 col-span-full text-center space-y-2">
        <p class="text-xs text-slate-400">Belum ada produk internal kader RELIGI yang cocok dengan pencarian <b>"${esc(q || 'semua produk')}"</b> di domisili <b>"${esc(selectedCity || 'semua wilayah')}"</b>.</p>
        <p class="text-xs text-sky-300">Gunakan tombol <b>Tokopedia / Shopee / Google Shopping</b> di atas untuk langsung menemukan barang serupa di kota Anda.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(r => {
    const d = r.data || {};
    const ph = (d.photos || [])[0];
    const waUrl = d.phone ? formatWaLink(d.phone, d.product, d.price, d.region) : '#';
    return `
      <div class="p-4 rounded-2xl bg-slate-50 border border-white/10 flex flex-col justify-between gap-3">
        <div class="space-y-2">
          ${ph ? `<img src="${ph}" alt="${esc(d.product)}" class="w-full aspect-video object-cover rounded-xl">` : ''}
          <div class="flex flex-wrap justify-between items-center gap-1 text-[10px]">
            <span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold">📍 ${esc(d.region || 'Indonesia')}</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/30 font-bold">✓ Kader Terverifikasi</span>
          </div>
          <h4 class="font-extrabold text-sm leading-snug">${esc(d.product)}</h4>
          <p class="text-base font-extrabold text-emerald-400">${rp(d.price)}</p>
          <p class="text-xs text-slate-500 line-clamp-3">${esc(d.desc)}</p>
        </div>
        ${d.phone
          ? `<a href="${waUrl}" target="_blank" rel="noopener" class="btn w-full text-center text-xs" style="background:#059669">💬 Pesan via WhatsApp</a>`
          : `<span class="text-[11px] text-slate-400">Kontak belum tersedia</span>`
        }
      </div>
    `;
  }).join('');
}

// Otomatis jalankan setiap kali fungsi render() dipanggil
const _origRenderMkt = render;
render = function () {
  _origRenderMkt();
  renderMarketEnhanced();
};
// ===== KOLABORASI MARKETPLACE LOKAL + PENCARIAN MARKETPLACE EKSTERNAL SESUAI DOMISILI =====
// KONFIGURASI AFFILIATE (Isi ID / parameter affiliate resmi Anda jika sudah terdaftar)
const AFFILIATE_CONFIG = {
  tokopediaParam: '', // Contoh: 'utm_source=affiliate&utm_medium=religi&utm_campaign=ID_ANDA'
  shopeeParam: ''     // Contoh: 'affiliate_id=ID_ANDA&sub_id=portal_religi'
// Otomatis jalankan setiap kali fungsi render() dipanggil secara aman
if (typeof render === 'function') {
  const _origRenderMkt = render;
  render = function () {
    _origRenderMkt();
    try { renderMarketEnhanced(); } catch (e) { console.warn('Market enhance error:', e); }
    try { renderBudayaSundaSection(); } catch (e) { console.warn('Budaya Sunda error:', e); }
  };
}

function initMarketFilterBar() {
  const sec = document.getElementById('t-market');
  if (!sec || document.getElementById('mkt-filter-bar')) return;

  const list = document.getElementById('l-market');
  if (!list) return;

  const bar = document.createElement('div');
  bar.id = 'mkt-filter-bar';
  bar.className = 'card p-4 mb-4 space-y-3 border border-emerald-500/30';
  bar.innerHTML = `
    <div class="grid sm:grid-cols-3 gap-3 items-end">
      <label class="block text-xs font-bold sm:col-span-2">
        Cari Produk / Jasa
        <input id="mkt-q" type="text" class="inp mt-1" placeholder="Ketik nama barang, kuliner, alat, atau jasa…" oninput="renderMarketEnhanced()">
      </label>
      <label class="block text-xs font-bold">
        Domisili / Kota (Ketik atau Pilih)
        <input id="mkt-city" list="mkt-city-list" type="text" class="inp mt-1" placeholder="Contoh: Bandung, Surabaya…" oninput="renderMarketEnhanced()">
        <datalist id="mkt-city-list"></datalist>
      </label>
    </div>
    <div id="mkt-external-box" class="pt-3 border-t border-white/10 space-y-2">
      <p class="text-[11px] font-bold text-sky-300">🌐 Cari juga di Marketplace Lain & Iklan Internet (Sesuai Domisili):</p>
      <div class="flex flex-wrap gap-2" id="mkt-ext-links"></div>
    </div>
  `;
  list.parentElement.insertBefore(bar, list);
}

function updateExternalMarketLinks(query, city) {
  const box = document.getElementById('mkt-ext-links');
  if (!box) return;

  const q = (query || '').trim();
  const c = (city || '').trim();
  const combined = [q, c].filter(Boolean).join(' ').trim();

  if (!combined) {
    box.innerHTML = `<span class="text-[11px] text-slate-400">Ketik nama barang dan/atau domisili di atas untuk memunculkan tautan pencarian Tokopedia, Shopee & Google Shopping.</span>`;
    return;
  }

  const encAll = encodeURIComponent(combined);
  const encQ = encodeURIComponent(q || 'produk lokal');
  const encCity = encodeURIComponent(c);

  const tokpedBase = `https://www.tokopedia.com/search?st=product&q=${encAll}`;
  const shopeeBase = `https://shopee.co.id/search?keyword=${encAll}`;
  const tokpedUrl = AFFILIATE_CONFIG.tokopediaParam ? `${tokpedBase}&${AFFILIATE_CONFIG.tokopediaParam}` : tokpedBase;
  const shopeeUrl = AFFILIATE_CONFIG.shopeeParam ? `${shopeeBase}&${AFFILIATE_CONFIG.shopeeParam}` : shopeeBase;
  const gShopUrl = `https://www.google.com/search?tbm=shop&q=${encAll}`;
  const gMapsUrl = `https://www.google.com/maps/search/${encQ}${c ? '+di+' + encCity : ''}`;

  box.innerHTML = `
    <a href="${tokpedUrl}" target="_blank" rel="noopener sponsored" class="btn2 text-xs px-3 py-1.5 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white">🛒 Tokopedia (${esc(c || 'Semua')})</a>
    <a href="${shopeeUrl}" target="_blank" rel="noopener sponsored" class="btn2 text-xs px-3 py-1.5 border border-orange-500/40 text-orange-300 hover:bg-orange-600 hover:text-white">🛍 Shopee (${esc(c || 'Semua')})</a>
    <a href="${gShopUrl}" target="_blank" rel="noopener" class="btn2 text-xs px-3 py-1.5 border border-sky-500/40 text-sky-300 hover:bg-sky-600 hover:text-white">🔍 Google Shopping / Iklan</a>
    <a href="${gMapsUrl}" target="_blank" rel="noopener" class="btn2 text-xs px-3 py-1.5 border border-amber-500/40 text-amber-300 hover:bg-amber-600 hover:text-white">📍 Toko Terdekat di Peta</a>
  `;
}

function renderMarketEnhanced() {
  const listEl = document.getElementById('l-market');
  if (!listEl) return;

  initMarketFilterBar();

  const allMarket = R.filter(r => r.status === 'approved' && r.kind === 'market');
  const dataList = document.getElementById('mkt-city-list');

  // Isi saran kota otomatis dari produk kader yang sudah terdaftar
  if (dataList) {
    const cities = [...new Set(allMarket.map(r => (r.data.region || '').trim()).filter(Boolean))].sort();
    dataList.innerHTML = cities.map(c => `<option value="${esc(c)}"></option>`).join('');
  }

  const q = (document.getElementById('mkt-q')?.value || '').trim().toLowerCase();
  const selectedCity = (document.getElementById('mkt-city')?.value || '').trim().toLowerCase();

  // Perbarui tautan pencarian eksternal sesuai kata kunci & domisili
  updateExternalMarketLinks(
    document.getElementById('mkt-q')?.value || '',
    document.getElementById('mkt-city')?.value || ''
  );

  const filtered = allMarket.filter(r => {
    const region = (r.data.region || '').trim().toLowerCase();
    const matchCity = !selectedCity || region.includes(selectedCity);
    const text = `${r.data.product || ''} ${r.data.desc || ''} ${region}`.toLowerCase();
    const matchQ = !q || text.includes(q);
    return matchCity && matchQ;
  });

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="p-4 rounded-2xl bg-slate-50 border border-white/10 col-span-full text-center space-y-2">
        <p class="text-xs text-slate-400">Belum ada produk internal kader RELIGI yang cocok dengan pencarian <b>"${esc(q || 'semua produk')}"</b> di domisili <b>"${esc(selectedCity || 'semua wilayah')}"</b>.</p>
        <p class="text-xs text-sky-300">Gunakan tombol <b>Tokopedia / Shopee / Google Shopping</b> di atas untuk langsung menemukan barang serupa di kota Anda.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(r => {
    const d = r.data || {};
    const ph = (d.photos || [])[0];
    const waUrl = d.phone ? formatWaLink(d.phone, d.product, d.price, d.region) : '#';
    return `
      <div class="p-4 rounded-2xl bg-slate-50 border border-white/10 flex flex-col justify-between gap-3">
        <div class="space-y-2">
          ${ph ? `<img src="${ph}" alt="${esc(d.product)}" class="w-full aspect-video object-cover rounded-xl">` : ''}
          <div class="flex flex-wrap justify-between items-center gap-1 text-[10px]">
            <span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold">📍 ${esc(d.region || 'Indonesia')}</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/30 font-bold">✓ Kader Terverifikasi</span>
          </div>
          <h4 class="font-extrabold text-sm leading-snug">${esc(d.product)}</h4>
          <p class="text-base font-extrabold text-emerald-400">${rp(d.price)}</p>
          <p class="text-xs text-slate-500 line-clamp-3">${esc(d.desc)}</p>
        </div>
        ${d.phone
          ? `<a href="${waUrl}" target="_blank" rel="noopener" class="btn w-full text-center text-xs" style="background:#059669">💬 Pesan via WhatsApp</a>`
          : `<span class="text-[11px] text-slate-400">Kontak belum tersedia</span>`
        }
      </div>
    `;
  }).join('');
}

// Otomatis jalankan setiap kali fungsi render() dipanggil
const _origRenderMkt = render;
render = function () {
  _origRenderMkt();
  renderMarketEnhanced();
};

// ===== LINK MEDIA & ARTIKEL KEBUDAYAAN SUNDA / JAWA BARAT =====
const BUDAYA_SUNDA_LINKS = [
  {
    name: 'Pikiran Rakyat — Budaya',
    desc: 'Berita dan artikel seputar tradisi, seni, bahasa, dan kebudayaan Sunda di Jawa Barat.',
    url: 'https://www.pikiran-rakyat.com/tag/budaya-sunda',
    tag: 'Media Jabar'
  },
  {
    name: 'Kompas.com — Kebudayaan Sunda',
    desc: 'Liputan mendalam tentang kearifan lokal, sejarah, dan adat istiadat masyarakat Sunda.',
    url: 'https://www.kompas.com/tag/budaya-sunda',
    tag: 'Nasional'
  },
  {
    name: 'detikJabar — Budaya & Sejarah',
    desc: 'Kabar terkini seni pertunjukan, festival budaya, dan situs bersejarah di Jawa Barat.',
    url: 'https://www.detik.com/jabar/budaya',
    tag: 'Regional Jabar'
  },
  {
    name: 'Tribun Jabar — Budaya Sunda',
    desc: 'Informasi kegiatan adat, kuliner tradisional, dan tokoh pelestari budaya Sunda.',
    url: 'https://jabar.tribunnews.com/tag/budaya-sunda',
    tag: 'Media Jabar'
  },
  {
    name: 'Disbudpar Jawa Barat',
    desc: 'Portal resmi Dinas Pariwisata dan Kebudayaan Provinsi Jawa Barat.',
    url: 'https://disparbud.jabarprov.go.id/',
    tag: 'Resmi Pemprov'
  },
  {
    name: 'Google News — Budaya Sunda',
    desc: 'Kumpulan berita terbaru otomatis tentang kebudayaan Sunda & Jawa Barat dari berbagai media.',
    url: 'https://news.google.com/search?q=kebudayaan+sunda+jawa+barat&hl=id&gl=ID&ceid=ID:id',
    tag: 'Update Otomatis'
  }
];

function renderBudayaSundaSection() {
  const sec = document.getElementById('t-news');
  if (!sec || document.getElementById('budaya-sunda-wrap')) return;

  const box = document.createElement('div');
  box.id = 'budaya-sunda-wrap';
  box.className = 'card p-5 space-y-4 mt-5 border border-amber-400/30';
  box.innerHTML = `
    <div class="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-3">
      <div>
        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/30 uppercase tracking-wider">RELIGI Berbudaya</span>
        <h3 class="font-extrabold text-lg mt-1">Pustaka & Media Artikel Kebudayaan Sunda / Jawa Barat</h3>
        <p class="text-xs text-slate-500">Kumpulan tautan media dan artikel terpercaya seputar tradisi, seni, sejarah, dan kearifan lokal Sunda & Jawa Barat.</p>
      </div>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
      ${BUDAYA_SUNDA_LINKS.map(item => `
        <a href="${esc(item.url)}" target="_blank" rel="noopener" class="p-4 rounded-xl bg-slate-50 border border-white/10 hover:border-amber-400 transition flex flex-col justify-between gap-2 group">
          <div class="space-y-1.5">
            <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-amber-300">${esc(item.tag)}</span>
            <h4 class="font-bold text-sm leading-snug group-hover:text-amber-300 transition">${esc(item.name)}</h4>
            <p class="text-xs text-slate-500">${esc(item.desc)}</p>
          </div>
          <span class="text-[11px] font-bold text-teal-600">Baca artikel →</span>
        </a>
      `).join('')}
    </div>
  `;
  sec.appendChild(box);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    try { renderBudayaSundaSection(); } catch (e) { console.warn(e); }
  });
} else {
  try { renderBudayaSundaSection(); } catch (e) { console.warn(e); }
}
