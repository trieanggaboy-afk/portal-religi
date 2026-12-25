# Portal RELIGI v2 (Vercel + Neon Postgres)

## Deploy (±5 menit)
1. Upload folder ini ke repo GitHub, atau jalankan `npm i -g vercel && vercel` di folder ini.
2. Vercel → Project → Storage → **Create Database → Neon (Postgres)** → Connect. `DATABASE_URL` terisi otomatis.
3. Project → Settings → Environment Variables, tambahkan:
   - `ADMIN_PASSWORD` : password Super Admin (kuat, bukan 2045)
   - `ADMIN_SECRET`   : teks acak panjang (untuk menandatangani sesi)
4. Redeploy. Tabel dibuat otomatis. Selesai.

## Database
Neon dasbor → Tables → `records` (semua kader, aduan, donasi, CSR, LPJ) dan `settings` (desain & redaksi). Bisa diekspor CSV.
