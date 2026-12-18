import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import flexoki from 'starlight-theme-flexoki';
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('./src/data/roadmap.json', import.meta.url), 'utf8'));
const deploymentRepository = process.env.GITHUB_REPOSITORY || process.env.ROADMAP_REPOSITORY;
const [owner, repository] = (deploymentRepository || data.meta.repository).split('/');
const site = `https://${owner.toLowerCase()}.github.io`;
const base = deploymentRepository
  ? (repository.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${repository}`)
  : '/system-software';
const short = (n) => String(n).padStart(2, '0');
const quarterSlug = (q) => `lessons/${q.toLowerCase()}`;
const monthSlug = (q, m) => `${quarterSlug(q)}/${m.toLowerCase()}`;

const sidebar = [
  { label: 'Trang chủ', link: '/' },
  { label: 'Tiến độ học tập', slug: 'tracker' },
  { label: 'Lộ trình 60 tuần', slug: 'roadmap' },
  { label: 'Tài liệu tham khảo', slug: 'resources' },
  { label: 'Dự án & Capstone', slug: 'projects' },
  ...data.quarters.map((q) => {
    const monthList = data.months.filter(m => data.weeks.some(w => w.quarter === q.quarter && w.month === m.month));
    return {
      label: q.quarter + ' · ' + q.goal.split(' (W')[0],
      collapsed: true,
      items: [
        { label: 'Tổng quan ' + q.quarter, slug: quarterSlug(q.quarter) },
        ...monthList.map(m => ({
          label: m.month,
          collapsed: true,
          items: [
            { label: 'Tổng quan ' + m.month, slug: monthSlug(q.quarter, m.month) },
            ...data.weeks.filter(w => w.month === m.month).map(w => ({
              label: 'Tuần ' + short(w.week),
              collapsed: true,
              items: [
                { label: 'Kế hoạch tuần ' + short(w.week), slug: `${monthSlug(q.quarter,m.month)}/w${short(w.week)}` },
                ...data.lessons.filter(d => d.week === w.week).map(d => ({label: d.id + ' · ' + d.title, slug: d.path}))
              ]
            }))
          ]
        }))
      ]
    };
  }),
  { label: 'Hướng dẫn sử dụng', slug: 'guide' },
];

export default defineConfig({
  site, base, output: 'static', trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: 'Software Roadmap',
      description: 'Lộ trình Software Development 60 tuần · Java, Full Stack, Cloud & AI',
      plugins: [flexoki()],
      locales: { root: { label: 'Tiếng Việt', lang: 'vi' } },
      sidebar,
      customCss: ['./src/styles/roadmap.css'],
      social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${owner}/${repository}` }],
      pagination: false,
    })
  ]
});
