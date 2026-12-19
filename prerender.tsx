import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { loadEnv } from 'vite';
import App from './src/App';
import { projects } from './src/data/projects';
import { defaultSiteUrl } from './src/data/site';

const site = loadEnv('production', process.cwd()).VITE_SITE_URL || defaultSiteUrl;
if (site && !/^https?:\/\//.test(site)) throw Error('Invalid VITE_SITE_URL');
const origin = site ? new URL(site).origin : '';
const template = readFileSync('dist/index.html', 'utf8');
const urls = [];
for (const lang of ['en', 'id'] as const) {
  const base = lang === 'id' ? '/id' : '';
  for (const route of ['/', ...projects.map(p => '/projects/' + p.slug + '/')]) {
    const path = base + route;
    const html = renderToString(
      <StaticRouter location={path} basename={base || '/'}>
        <App lang={lang} origin={origin} />
      </StaticRouter>
    );
    const start = html.indexOf('<script type="application/ld+json"');
    const end = html.indexOf('</script>', start) + 9;
    if (start < 0 || end < 9 || !html.includes('<h1')) throw Error(path);
    const page = template.replace('lang="en"', 'lang="' + lang + '"')
      .replace('</head>', () => html.slice(0, start) + '</head>')
      .replace('<div id="root"></div>', () => '<div id="root">' + html.slice(start) + '</div>');
    mkdirSync('dist' + path, { recursive: true });
    writeFileSync('dist' + path + 'index.html', page);
    urls.push('<url><loc>' + origin + path + '</loc></url>');
  }
}
if (origin) writeFileSync('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>');
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n' + (origin ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''));
console.log('Rendered', urls.length, 'pages.', origin || 'Set VITE_SITE_URL for sitemap and absolute URLs.');

