import { profile } from '../../data/profile';
import { useEffect, useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { achievements } from '../../data/achievements';
import { AchievementItem } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const achievementIdMap: Record<
  string,
  {
    category: string;
    title: string;
    summary: string;
    credentialFocus: string[];
    verificationNote: string;
  }
> = {
  'rice-award': {
    category: 'Penghargaan',
    title: '2nd Honorable Mention, International Data Science',
    summary:
      'Diraih melalui Rice Seed Supply Chain Vulnerability Simulator yang memadukan klasterisasi K-Means, prediksi XGBoost, dan SHAP dengan uji stres skenario untuk keputusan kebijakan.',
    credentialFocus: [
      'Segmentasi kerentanan pasokan regional berbasis K-Means',
      'Prediksi XGBoost dengan atribusi pendorong kebijakan SHAP',
      'Kerangka uji stres skenario interaktif',
    ],
    verificationNote: 'Studi kasus dan diagnostik eksperimen tersedia di bagian Proyek Unggulan.',
  },
  'fakenews-award': {
    category: 'Penghargaan',
    title: '2nd Runner-Up, AI Research / Data Mining Competition',
    summary:
      'Diakui atas sistem Multimodal Fake News Detection berakurasi 95,72% (+4,32 poin di atas baseline teks saja) menggunakan IndoBERT, MobileNetV3-Small, dan Wav2Vec2.',
    credentialFocus: [
      'Late fusion tiga modalitas: teks, gambar, dan audio',
      'Akurasi 95,72% dengan semi-supervised pseudo-labeling',
      'Tolok ukur deteksi misinformasi berita politik Indonesia',
    ],
    verificationNote: 'Rincian arsitektur dan tolok ukur fusi tersedia di bagian Proyek Unggulan.',
  },
  'gpa-distinction': {
    category: 'Akademik',
    title: 'Computer Science, Konsentrasi Big Data & Software Engineering',
    summary:
      `IPK kumulatif ${profile.education.gpa} dengan konsentrasi analitik Big Data, sistem machine learning, dan rekayasa perangkat lunak.`,
    credentialFocus: [
      `IPK Kumulatif: ${profile.education.gpa}`,
      'Konsentrasi: Big Data & Software Engineering',
      'Riset terapan pada pemeliharaan prediktif dan AI multimodal',
    ],
    verificationNote: 'Terverifikasi melalui transkrip akademik Universitas Amikom Yogyakarta.',
  },
  'dicoding-ml': {
    category: 'Sertifikasi',
    title: 'Spesialisasi Machine Learning & Data Science',
    summary:
      'Menyelesaikan pelatihan intensif berbasis proyek mencakup pengolahan data Python, pemodelan terawasi dan tak terawasi, serta evaluasi deep learning.',
    credentialFocus: [
      'Analisis Data Eksploratif & Rekayasa Fitur',
      'Evaluasi Model Scikit-learn & Deep Learning',
      'Deployment Analitik Interaktif End-to-End',
    ],
    verificationNote: 'Kelulusan berbasis peninjauan proyek sesuai standar kurikulum Dicoding.',
  },
  'turbofan-research-milestone': {
    category: 'Riset',
    title: 'Studi Komparatif Explainable AI pada NASA C-MAPSS',
    summary:
      'Naskah riset yang membandingkan XGBoost dan Attention Bi-LSTM untuk prediksi Remaining Useful Life (RUL) mesin turbofan dengan SHAP dan Integrated Gradients.',
    credentialFocus: [
      '13.55 RMSE pada FD001 (XGBoost dengan fitur bergulir)',
      'Protokol validasi berbasis unit mesin bebas kebocoran data',
      'Atribusi sensor termodinamika dengan SHAP dan Integrated Gradients',
    ],
    verificationNote: 'Metodologi eksperimen dan ringkasan studi tersedia di bagian Riset & Proyek.',
  },
};

export function Achievements() {
  const [selectedItem, setSelectedItem] = useState<AchievementItem | null>(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const selectedLocalized =
    selectedItem && lang === 'id' ? achievementIdMap[selectedItem.id] : undefined;

  return (
    <section
      id="achievements"
      className="border-y border-[#E2E8F0] bg-[#FFFFFF] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#1E293B]/40"
    >
      <Container>
        <SectionHeading
          eyebrow={t('Achievements & Certifications', 'Penghargaan & Kredensial')}
          title={t(
            'Recognition and credentials.',
            'Penghargaan dan kredensial.'
          )}
          description={t(
            'Select any record to inspect verified credential focus and supporting documentation notes.',
            'Pilih salah satu pencapaian untuk meninjau rincian kompetensi dan catatan dokumentasi pendukung.'
          )}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {achievements.map((item) => {
            const localized = lang === 'id' ? achievementIdMap[item.id] : undefined;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-left transition-colors duration-150 hover:border-[#2563EB]/50 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-[#60A5FA]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span>
                      <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">
                        {localized ? localized.category : item.category}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[#64748B] transition-colors group-hover:text-[#2563EB] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {localized ? localized.title : item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {item.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    {localized ? localized.summary : item.summary}
                  </p>
                </div>

                <p className="mt-5 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  {t('Inspect Credential Details →', 'Lihat Detail Kredensial →')}
                </p>
              </button>
            );
          })}
        </div>
      </Container>

      {/* Accessible Achievement / Certificate Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 shadow-xl dark:border-slate-800 dark:bg-[#1E293B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  {(selectedLocalized ? selectedLocalized.category : selectedItem.category)} ·{' '}
                  {selectedItem.year}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={t('Close modal', 'Tutup dialog')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#111827] dark:border-slate-700 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="achievement-modal-title"
              className="mt-5 font-display text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]"
            >
              {selectedLocalized ? selectedLocalized.title : selectedItem.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
              {t('Issued by', 'Diterbitkan oleh')} {selectedItem.issuer}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#111827] dark:text-[#F8FAFC]">
              {selectedLocalized ? selectedLocalized.summary : selectedItem.summary}
            </p>

            <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {t('Verified Competencies & Scope', 'Kompetensi & Ruang Lingkup Terverifikasi')}
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#111827] dark:text-[#F8FAFC]">
                {(selectedLocalized
                  ? selectedLocalized.credentialFocus
                  : selectedItem.credentialFocus
                ).map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs text-[#64748B] dark:border-slate-800 dark:bg-[#0F172A] dark:text-[#94A3B8]">
              {selectedLocalized
                ? selectedLocalized.verificationNote
                : selectedItem.verificationNote}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
