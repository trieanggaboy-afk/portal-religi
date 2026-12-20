import crypto from 'crypto';
const tok = () => crypto.createHmac('sha256', process.env.ADMIN_SECRET || 'x').update('religi-admin').digest('hex');
export const isAdmin = req => (req.headers.cookie || '').split(';').some(c => c.trim() === 'rt=' + tok());
export const okPass = p => { const a = Buffer.from(String(p || '')), b = Buffer.from(process.env.ADMIN_PASSWORD || ''); return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b); };
export const cookie = () => `rt=${tok()}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`;
