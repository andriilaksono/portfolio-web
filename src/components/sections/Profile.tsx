import { Link } from 'react-router-dom';
import { Container } from '../layout/Container';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';

export function Profile() {
  const { t } = useLanguage();
  const sections = [
    ['about', t('Education & skills', 'Pendidikan & keahlian'),
      <><h3>{profile.education.institution}</h3>
      <p>{t('Computer Science undergraduate, Big Data & Software Engineering. Expected graduation in 2026. GPA',
      'Mahasiswa S1 Informatika, konsentrasi Big Data & Software Engineering. Target lulus 2026. IPK')} {profile.education.gpa}.</p>
      <p>Python · SQL · scikit-learn · PyTorch · TensorFlow · FastAPI · Streamlit</p></>],
    ['experience', t('Experience', 'Pengalaman'),
      <><h3>ID/X Partners · {t('Virtual Data Science Internship', 'Magang Virtual Data Science')}</h3>
      <p>Feb – Mar 2025</p>
      <p>{t('I prepared lending data, engineered features and compared classification models to assess credit risk.',
      'Saya menyiapkan data pinjaman, menyusun fitur, dan membandingkan model klasifikasi untuk menilai risiko kredit.')}</p>
      <a href={profile.github + '/Virtual-Internship-Data-Scientist-Rakamin-IDX-Partners-'}>{t('View credit risk project', 'Lihat proyek risiko kredit')} ↗</a></>],
    ['research', t('Research', 'Riset'),
      <><h3>{t('Predictive maintenance for aircraft engines', 'Pemeliharaan prediktif mesin pesawat')}</h3>
      <p>{t('I compared XGBoost and Attention Bi-LSTM on NASA C-MAPSS and used SHAP and Integrated Gradients to identify which sensors influenced the forecasts.',
      'Saya membandingkan XGBoost dan Attention Bi-LSTM pada data NASA C-MAPSS, lalu menelusuri pengaruh setiap sensor terhadap prediksi dengan SHAP dan Integrated Gradients.')}</p>
      <Link to="/projects/turbofan-rul-prediction/">{t('Explore the methods', 'Pelajari metode riset')} →</Link></>],
    ['achievements', t('Awards', 'Prestasi'),
      <><h3>2nd Honorable Mention · International Data Science</h3>
      <p>Jul 2026 · <Link to="/projects/rice-supply-chain-simulator/">{t('Rice seed supply chain simulator', 'Simulator rantai pasok benih padi')}</Link></p>
      <h3 className="mt-6">{t('2nd Runner-Up', 'Juara 3')} · AI Research / Data Mining</h3>
      <p>{t('Oct', 'Okt')} 2025 · <Link to="/projects/multimodal-fake-news/">{t('Multimodal fake news detection', 'Deteksi berita palsu multimodal')}</Link></p></>],
  ] as const;
  return <Container>
    {sections.map(([id, title, content]) => (
      <section key={id} id={id} className="grid gap-5 border-t border-slate-200 py-10 md:grid-cols-3 md:py-14 dark:border-slate-800">
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        <div className="max-w-2xl space-y-2 leading-7 text-slate-600 md:col-span-2 dark:text-slate-300 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-900 dark:[&_h3]:text-white [&_a]:text-blue-700 dark:[&_a]:text-blue-300 [&_a:hover]:underline">{content}</div>
      </section>
    ))}
  </Container>;
}
