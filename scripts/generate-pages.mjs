import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const docs = resolve(root,'src/content/docs');
const data = JSON.parse(readFileSync(resolve(root,'src/data/roadmap.json'), 'utf8'));
const pad = n => String(n).padStart(2,'0');
const qPath = q => 'lessons/' + q.toLowerCase();
const mPath = (q,m) => qPath(q) + '/' + m.toLowerCase();
const front = (title, description) => '---\ntitle: ' + JSON.stringify(title) + '\ndescription: ' + JSON.stringify(description) + '\ntableOfContents: false\n---\n\n';
function writePage(path, title, description, component, props = {}) {
  const file = resolve(docs,path+'.mdx');
  mkdirSync(dirname(file), {recursive:true});
  const componentPath = relative(dirname(file),resolve(root,'src/components',component+'.astro')).replaceAll('\\','/');
  const attrs = Object.entries(props).map(([k,v]) => ' '+k+'={'+JSON.stringify(v)+'}').join('');
  const source = front(title,description) + "import View from '"+componentPath+"';\n\n<View"+attrs+" />\n";
  writeFileSync(file,source,'utf8');
}
writePage('index','Software Development Roadmap','Lộ trình Full Stack Java 60 tuần','Overview');
writePage('tracker','Tiến độ học tập','Theo dõi 360 buổi học','Tracker');
writePage('roadmap','Lộ trình 60 tuần','Mục tiêu, checkpoint và danh sách tuần','RoadmapIndex');
writePage('resources','Tài liệu tham khảo','Danh mục 19 tài liệu từ Excel','Resources');
writePage('projects','Dự án & Capstone','15 mini project, 5 dự án quý và Capstone','Projects');
for (const q of data.quarters) writePage(qPath(q.quarter)+'/index',q.quarter+' — '+q.goal.split(' (W')[0],q.goal,'PeriodView',{kind:'quarter',code:q.quarter});
for (const m of data.months) {
  const q = data.weeks.find(w=>w.month===m.month).quarter;
  writePage(mPath(q,m.month)+'/index',m.month+' — '+m.goal,m.goal,'PeriodView',{kind:'month',code:m.month});
}
for (const w of data.weeks) writePage(mPath(w.quarter,w.month)+'/w'+pad(w.week),'Tuần '+pad(w.week)+' — '+w.goal,w.goal,'PeriodView',{kind:'week',code:w.week});
for (const l of data.lessons) writePage(l.path,l.id+' — '+l.title,l.topic+' · '+l.date,'LessonView',{id:l.id});
console.log('Đã sinh '+(5+data.quarters.length+data.months.length+data.weeks.length+data.lessons.length)+' trang MDX; guide.md được giữ riêng.');
