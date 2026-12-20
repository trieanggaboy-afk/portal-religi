/* Menyambungkan frontend lama ke backend Vercel (/api/db). Dimuat setelah script utama. */
let adminToken = '';
const _fetch = window.fetch.bind(window);
window.fetch = (u, o = {}) => (adminToken && String(u).startsWith(GOOGLE_SCRIPT_URL))
  ? _fetch(u, { ...o, headers: { ...(o.headers || {}), Authorization: 'Bearer ' + adminToken } })
  : _fetch(u, o);

async function adminCall(action, payload) {
  try {
    const r = await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ...payload }) });
    const j = await r.json();
    if (j.status !== 'ok') throw new Error(j.message || 'Gagal');
    return true;
  } catch (e) { showToast(e.message || 'Gagal menghubungi server.', 'error'); return false; }
}

async function verifySuperAdminPIN() {
  const pin = document.getElementById('super-admin-pin-input')?.value.trim();
  try {
    const r = await _fetch(GOOGLE_SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'login', pin }) });
    const j = await r.json();
    if (j.status !== 'ok') throw new Error(j.message || 'PIN salah!');
    adminToken = j.token;
    isSuperAdminAuthenticated = true;
    enforceAdminOnlyControls();
    document.getElementById('super-admin-login-box').classList.add('hidden');
    document.getElementById('super-admin-workspace').classList.remove('hidden');
    await syncFromGoogleSheets(false); // admin menerima semua data, termasuk yang belum disetujui
    populateSuperAdminInputs(); renderAdminModerationList(); renderAdminDropdownsEditor();
    showToast('Selamat datang, Super Admin RELIGI!', 'success');
  } catch (e) { showToast(e.message || 'PIN salah!', 'error'); }
}

async function approveModerationItem(cat, i) {
  const it = cloudDB[cat]?.[i];
  if (!isSuperAdminAuthenticated || !it?._id) return showToast('Segarkan data dari Cloud terlebih dahulu.', 'error');
  if (!await adminCall('setStatus', { table: cat, id: it._id, status: 'Disetujui' })) return;
  it[cat === 'members' ? 'approvalStatus' : 'status'] = 'Disetujui';
  saveLocalDB(); renderAllData(); renderAdminModerationList();
  showToast('Data disetujui dan tampil di publik & Peta GPS!', 'success');
}

async function deleteModerationItem(cat, i) {
  const it = cloudDB[cat]?.[i];
  if (!isSuperAdminAuthenticated || !it?._id) return showToast('Segarkan data dari Cloud terlebih dahulu.', 'error');
  if (!await adminCall('delete', { table: cat, id: it._id })) return;
  cloudDB[cat].splice(i, 1);
  saveLocalDB(); renderAllData(); renderAdminModerationList();
  showToast('Data berhasil dihapus.', 'info');
}

// Sekarang hanya menyimpan pengaturan (desain, teks, dropdown); data tabel dikelola per-item di atas.
async function syncAllToGoogleSheets(notify = false) {
  if (!isSuperAdminAuthenticated) return;
  captureAllInlineTexts();
  setCloudStatus('syncing', 'Menyimpan...');
  const ok = await adminCall('saveSettings', { settings: cloudDB.settings || {} });
  setCloudStatus(ok ? 'connected' : 'local', ok ? 'Cloud Terhubung' : 'Mode Lokal');
  if (ok && notify) showToast('Pengaturan berhasil dipublikasikan!', 'success');
}

// PIN kini diatur lewat environment variable di Vercel, bukan dari halaman.
document.addEventListener('DOMContentLoaded', () => document.getElementById('admin-new-pin')?.closest('div')?.remove());
