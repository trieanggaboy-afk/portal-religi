const fs = require('fs');
(async () => {
  let h;
  try { h = fs.readFileSync('index.html', 'utf8'); }
  catch (_) {
    const r = await fetch('https://raw.githubusercontent.com/trieanggaboy-afk/portal-religi/main/index.html');
    if (!r.ok) throw new Error('Unduh index.html gagal: ' + r.status);
    h = await r.text();
  }
  if (!h.includes('override.js')) {
    const n = h.replace(/const GOOGLE_SCRIPT_URL = '[^']*';/, "const GOOGLE_SCRIPT_URL = '/api/db';");
    if (n === h) throw new Error('Baris GOOGLE_SCRIPT_URL tidak ditemukan');
    h = n.replace(' (PIN Default: <strong>2045</strong>)', '').replace('Masukkan PIN (2045)', 'Masukkan PIN').replace('</body>', '<script src="/override.js"></script>\n</body>');
  }
  fs.mkdirSync('public', { recursive: true });
  fs.writeFileSync('public/index.html', h);
  fs.copyFileSync('override.js', 'public/override.js');
  console.log('Build selesai.');
})().catch((e) => { console.error(e); process.exit(1); });
