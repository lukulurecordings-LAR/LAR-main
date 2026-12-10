import { readFileSync, existsSync } from 'node:fs';

const requiredFiles = [
  'dist/index.html',
  'dist/robots.txt',
  'dist/sitemap.xml',
  'dist/lukulu-logo-dark.png',
  'dist/lukulu-logo-light.png',
];

for (const file of requiredFiles) {
  if (!existsSync(file)) throw new Error(`Missing build artifact: ${file}`);
}

const html = readFileSync('dist/index.html', 'utf8');
for (const text of [
  'https://www.lukuluacademy.com/',
  'application/ld+json',
  'twitter:card',
  'og:site_name',
]) {
  if (!html.includes(text)) throw new Error(`Missing metadata in built HTML: ${text}`);
}

const dataSource = readFileSync('src/data/academyData.ts', 'utf8');
const courseCodes = dataSource.match(/code: '[A-Z0-9-]+'/g) ?? [];
if (courseCodes.length !== 14) {
  throw new Error(`Expected 14 course programmes, found ${courseCodes.length}`);
}
if (!dataSource.includes('https://djnastor.github.io/LAR-curriculumn/')) {
  throw new Error('Missing GitHub Student Portal link');
}

console.log('Lukulu Academy rebuilt smoke checks passed (14 modules + GitHub Student Hub + brand assets verified).');
