import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const data=JSON.parse(readFileSync(resolve(root,'src/data/roadmap.json'),'utf8'));
const {lessons,weeks,months,quarters,books}=data;
assert.equal(lessons.length,360);assert.equal(weeks.length,60);assert.equal(months.length,15);assert.equal(quarters.length,5);assert.equal(books.length,19);
assert.equal(new Set(lessons.map(d=>d.id)).size,360);
assert.equal(new Set(lessons.map(d=>d.path)).size,360);
assert.equal(lessons.reduce((a,d)=>a+d.planHours,0),840);
assert.equal(lessons.filter(d=>d.status==='Hoàn thành').length,8);
assert.equal(lessons.filter(d=>d.publish).length,23);
assert.equal(Math.round(lessons.reduce((a,d)=>a+(d.actualHours||0),0)*10)/10,20.3);
assert.equal(lessons[0].date,data.meta.start);assert.equal(lessons.at(-1).date,data.meta.end);
const validUrl=s=>{try{return ['https:','http:'].includes(new URL(s).protocol)}catch{return false}};
const fileExists=path=>assert(existsSync(resolve(root,'src/content/docs',path)), 'Missing docs page '+path);
const pad=n=>String(n).padStart(2,'0');
for(const [i,d] of lessons.entries()){
  assert.equal(d.order,i+1);assert.equal(d.id,'D'+String(i+1).padStart(3,'0'));assert.equal(d.week,Math.ceil((i+1)/6));
  assert(d.title&&d.section&&d.exercise1&&d.exercise2);assert(books.some(b=>b.id===d.bookId));
  assert(validUrl(d.bookUrl)&&validUrl(d.exercise1Url)&&validUrl(d.exercise2Url));assert(d.planHours>0);
  assert.equal(d.done,d.status==='Hoàn thành');
  assert.equal(d.path,`lessons/${d.quarter.toLowerCase()}/${d.month.toLowerCase()}/${d.id.toLowerCase()}-${d.slug}`);
  fileExists(d.path+'.mdx');
}
for(const w of weeks){
  const ds=lessons.filter(d=>d.week===w.week);assert.equal(ds.length,6);assert.equal(ds.reduce((a,d)=>a+d.planHours,0),14);assert(w.goal&&w.deliverable);
  fileExists(`lessons/${w.quarter.toLowerCase()}/${w.month.toLowerCase()}/w${pad(w.week)}.mdx`);
}
for(const m of months){
  const ds=lessons.filter(d=>d.month===m.month);assert.equal(ds.length,24);assert(m.goal&&m.project);
  assert.equal(ds.reduce((a,d)=>a+d.planHours,0),56);fileExists(`lessons/${ds[0].quarter.toLowerCase()}/${m.month.toLowerCase()}/index.mdx`);
}
for(const q of quarters){
  const ds=lessons.filter(d=>d.quarter===q.quarter);assert.equal(ds.length,72);assert(q.goal&&q.project);
  assert.equal(ds.reduce((a,d)=>a+d.planHours,0),168);fileExists(`lessons/${q.quarter.toLowerCase()}/index.mdx`);
}
for(const name of ['index','tracker','roadmap','projects','resources'])fileExists(name+'.mdx');
fileExists('guide.md');
console.log('OK: 360 buổi · 720 bài tập · 60 tuần · 15 tháng · 5 quý · 19 tài liệu · 840 giờ.');
