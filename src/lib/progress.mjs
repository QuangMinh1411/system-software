export const STORAGE_KEY = 'software-roadmap:progress:v1';
export const STATUSES = ['Chưa học', 'Đang học', 'Hoàn thành', 'Tạm hoãn'];
const isRecord = value => !!value && typeof value === 'object' && !Array.isArray(value);

export function sanitizeProgress(value) {
  if (!isRecord(value)) throw new Error('Dữ liệu tiến độ không hợp lệ.');
  const result = {};
  for (const [id, entry] of Object.entries(value)) {
    if (!/^D\d{3}$/.test(id) || !isRecord(entry)) continue;
    const clean = {};
    if (STATUSES.includes(entry.status)) clean.status = entry.status;
    if (entry.actualHours === null) clean.actualHours = null;
    else if (typeof entry.actualHours === 'number' && Number.isFinite(entry.actualHours) && entry.actualHours >= 0) clean.actualHours = entry.actualHours;
    if (typeof entry.notes === 'string') clean.notes = entry.notes.slice(0, 10000);
    if (Object.keys(clean).length) result[id] = clean;
  }
  return result;
}
export function getProgress(storage) {
  try { return sanitizeProgress(JSON.parse((storage ?? globalThis.localStorage).getItem(STORAGE_KEY) || '{}')); }
  catch { return {}; }
}
export function storeProgress(value, storage) {
  try {
    (storage ?? globalThis.localStorage).setItem(STORAGE_KEY, JSON.stringify(sanitizeProgress(value)));
    if (typeof window !== 'undefined') window.dispatchEvent(new Event('roadmap:progress'));
    return true;
  } catch { return false; }
}
export function effective(lesson, overrides) {
  return { ...lesson, ...(overrides[lesson.id] || {}) };
}
export function summarize(lessons, overrides = {}) {
  const values = lessons.map(d => effective(d, overrides));
  const done = values.filter(d => d.status === 'Hoàn thành').length;
  return { total: values.length, done, pct: values.length ? (done / values.length * 100) : 0,
    active: values.filter(d => d.status === 'Đang học').length,
    paused: values.filter(d => d.status === 'Tạm hoãn').length,
    planned: values.reduce((a,d) => a + d.planHours, 0),
    actual: values.reduce((a,d) => a + (d.actualHours || 0), 0) };
}
