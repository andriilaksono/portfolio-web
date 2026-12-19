import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { publications } from '../../data/research';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const methodologyId = [
  'Mengevaluasi telemetri multi-sensor NASA C-MAPSS FD001 setelah memangkas kanal bervarians nol.',
  'Merumuskan target RUL linear piecewise dengan batas atas 125 siklus operasional untuk memodelkan awal keausan mesin.',
  'Membandingkan rekayasa fitur statistik jendela bergulir (XGBoost) melawan pemodelan sekuens temporal (Attention Bi-LSTM) dengan validasi berbasis unit mesin.',
  'Menerapkan atribusi SHAP dan Integrated Gradients untuk menginterpretasikan pendorong sensor global maupun per siklus (termasuk Ps30 dan T50).',
];

export function Research() {
  const { lang, t } = useLanguage();

  return (
    <section id="research" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('Research & Publications', 'Riset & Publikasi')}
          title={t(
            'Accurate predictions, and the evidence for why.',
            'Prediksi yang akurat, beserta bukti penyebabnya.'
          )}
          description={t(
            'Controlled experiments that pair predictive performance with transparent model attribution.',
            'Eksperimen terkontrol yang memadukan performa prediktif dengan atribusi model yang transparan.'
          )}
        />

        <div className="mt-12 space-y-8">
          {publications.map((pub) => {
            const steps = lang === 'id' ? methodologyId : pub.methodology;
            return (
              <article
                key={pub.id}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#1E293B]"
              >
                {/* Unboxed publication metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    {t(pub.status, '[CONFIRM: Draf / Terkirim / Sedang Ditinjau]')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{pub.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pub.venue}</span>
                </div>

                <h3 className="mt-3 max-w-4xl font-display text-xl font-semibold leading-snug text-[#111827] sm:text-2xl dark:text-[#F8FAFC] [text-wrap:balance]">
                  {pub.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                  {t('Authors', 'Penulis')}: {pub.authors.join(', ')}
                </p>

                {/* Abstract */}
                <div className="mt-6 border-t border-[#E2E8F0] pt-6 dark:border-slate-800">
                  <h4 className="text-xs font-medium tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    {t('Abstract', 'Abstrak')}
                  </h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#111827] dark:text-[#F8FAFC]">
                    {pub.abstract}
                  </p>
                </div>

                {/* Methodology & Results */}
                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-6 lg:grid-cols-12 dark:border-slate-800">
                  <div className="lg:col-span-7">
                    <h4 className="text-xs font-medium tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                      {t('Experimental Methodology', 'Metodologi Eksperimen')}
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {steps.map((step, index) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                            0{index + 1}.
                          </span>
                          <span className="text-[#111827] dark:text-[#F8FAFC]">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    <h4 className="text-xs font-medium tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                      {t('Documented Findings', 'Temuan Terdokumentasi')}
                    </h4>
                    <div className="mt-3 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F172A]">
                      {pub.results.map((res) => (
                        <div key={res.label} className="p-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                              {res.label}
                            </span>
                            <span className="font-mono text-sm font-semibold text-[#111827] tabular-nums dark:text-[#F8FAFC]">
                              {res.value}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                            {res.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5 dark:border-slate-800">
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {pub.doi
                      ? `DOI: ${pub.doi}`
                      : t(
                          'DOI will be listed upon formal journal indexing.',
                          'DOI akan dicantumkan setelah pengindeksan jurnal resmi.'
                        )}
                  </p>

                  {pub.relatedProjectSlug && (
                    <Link
                      to={`/projects/${pub.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {t(
                          'Inspect Full Technical Case Study',
                          'Lihat Studi Kasus Teknis Lengkap'
                        )}
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
