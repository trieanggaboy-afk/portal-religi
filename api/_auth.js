import crypto from 'crypto';
import { sql } from './_db.js';
const mac = s => crypto.createHmac('sha256', process.env.ADMIN_SECRET || 'x').update(s).digest('hex');
const ck = (req, n) => (req.headers.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith(n + '='))?.slice(n.length + 1);
export const isAdmin = req => ck(req, 'rt') === mac('religi-admin');
export const okPass = p => { const a = Buffer.from(String(p || '')), b = Buffer.from(process.env.ADMIN_PASSWORD || ''); return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b); };
export const cookie = () => `rt=${mac('religi-admin')}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`;
export const coordCookie = n => `ct=${Buffer.from(n).toString('base64url')}.${mac('c:' + n)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`;
export const hashPw = p => { const s = crypto.randomBytes(16).toString('hex'); return s + ':' + crypto.scryptSync(String(p), s, 32).toString('hex'); };
export const checkPw = (p, h) => { const [s, k] = String(h).split(':'); const d = crypto.scryptSync(String(p || ''), s, 32), b = Buffer.from(k || '', 'hex'); return b.length === d.length && crypto.timingSafeEqual(d, b); };
export async function who(req) {
  if (isAdmin(req)) return { role: 'admin', name: 'Super Admin' };
  const v = ck(req, 'ct'); if (!v) return null;
  const [u, m] = v.split('.'); const name = Buffer.from(u || '', 'base64url').toString();
  if (m !== mac('c:' + name)) return null;
  return (await sql`select 1 from coords where username=${name}`).length ? { role: 'coord', name } : null;
}
