import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { defaultSiteUrl } from './data/site';
import './index.css';

const root = document.getElementById('root')!;
const lang = /^\/id(?:\/|$)/.test(location.pathname) ? 'id' : 'en';
document.documentElement.lang = lang;
const origin = new URL(import.meta.env.VITE_SITE_URL || defaultSiteUrl).origin;
const app = (
  <BrowserRouter basename={lang === 'id' ? '/id' : '/'}>
    <App lang={lang} origin={origin} />
  </BrowserRouter>
);
const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
if (root.hasChildNodes() && canonical && new URL(canonical.href).pathname === location.pathname.replace(/\/?$/, '/')) hydrateRoot(root, app);
else createRoot(root).render(app);
