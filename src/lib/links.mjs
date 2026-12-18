export const urlFor = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + String(path).replace(/^\/+|\/+$/g, '') + (path ? '/' : '');
};
export const pad = n => String(n).padStart(2, '0');
export const quarterPath = q => 'lessons/' + q.toLowerCase();
export const monthPath = (q, m) => quarterPath(q) + '/' + m.toLowerCase();
export const weekPath = (q,m,w) => monthPath(q,m) + '/w' + pad(w);
export const formatDate = iso => iso.split('-').reverse().join('/');
