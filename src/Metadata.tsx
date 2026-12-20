import { useLocation } from 'react-router-dom';
import { useLanguage } from './context/LanguageContext';
import { getProjectBySlug } from './data/projects';
import { profile } from './data/profile';
import { copy } from './data/copy';

export function Metadata({ origin }: { origin: string }) {
  const { lang, t } = useLanguage();
  const path = useLocation().pathname.replace(/\/$/, '');
  const project = getProjectBySlug(path.match(/^\/projects\/([^/]+)$/)?.[1] ?? '');
  if (path && !project) return <meta name="robots" content="noindex" />;
  const title = project ? project.title + ' | Andri Laksono' :
    'Andri Laksono | AI Engineer & Data Scientist';
  const description = project ? t(copy[project.id][0], copy[project.id][1]) : t(
    'Explore Andri Laksono’s AI engineering and data science projects in Yogyakarta, Indonesia, including predictive maintenance, multimodal AI and document search.',
    'Portofolio Andri Laksono, AI Engineer dan Data Scientist di Yogyakarta. Lihat proyek prediksi umur mesin, deteksi berita palsu, dan pencarian dokumen.');
  const url = (locale: string) => origin + (locale === 'id' ? '/id' : '') + path + '/';
  const preview = origin + (project ? `/assets/case-studies/${project.visualType}.jpg` : profile.photo);
  const person = {
    '@type': 'Person', name: profile.name, jobTitle: ['AI Engineer', 'Data Scientist'],
    sameAs: [profile.github, profile.linkedin], image: origin + profile.photo,
    knowsAbout: ['Machine Learning', 'Computer Vision', 'Data Science', 'Natural Language Processing']
  };
  const schema = {
    '@context': 'https://schema.org', name: title, description, inLanguage: lang,
    url: url(lang), ...(project ? { '@type': 'CreativeWork', author: person } :
      { '@type': 'ProfilePage', mainEntity: person })
  };
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url(lang)} />
    <link rel="alternate" hrefLang="en" href={url('en')} />
    <link rel="alternate" hrefLang="id" href={url('id')} />
    <link rel="alternate" hrefLang="x-default" href={url('en')} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content={project ? 'article' : 'profile'} />
    <meta property="og:locale" content={t('en_US', 'id_ID')} />
    <meta property="og:url" content={url(lang)} />
    <meta property="og:image" content={preview} />
    <meta name="twitter:card" content={project ? 'summary_large_image' : 'summary'} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={preview} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
  </>;
}
