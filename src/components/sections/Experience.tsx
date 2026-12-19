import { useLanguage } from '../../context/LanguageContext';
import { experiences } from '../../data/experience';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const experienceIdMap: Record<
  string,
  {
    type: string;
    position: string;
    description: string;
    responsibilities: string[];
    achievement: string;
  }
> = {
  'amikom-research': {
    type: 'Riset & Akademik',
    position: 'AI Researcher',
    description:
      'Melaksanakan riset machine learning terapan dan explainable AI dalam program studi Computer Science (Konsentrasi Big Data & Software Engineering).',
    responsibilities: [
      'Membandingkan XGBoost berfitur temporal bergulir melawan Attention Bi-LSTM pada dataset degradasi turbofan NASA C-MAPSS.',
      'Menerapkan validasi berbasis unit mesin bebas kebocoran data serta memverifikasi atribusi sensor dengan SHAP dan Integrated Gradients.',
      'Menyusun naskah riset komparatif yang membahas protokol eksperimen, performa model, dan analisis galat fisik.',
    ],
    achievement:
      'Mencapai 13.55 RMSE pada FD001 menggunakan XGBoost dengan atribusi sensor SHAP yang transparan.',
  },
  'idx-partners-intern': {
    type: 'Magang',
    position: 'Data Scientist Intern',
    description:
      'Menyelesaikan pipeline penilaian risiko kredit secara menyeluruh mulai dari prapemrosesan data pinjaman hingga pemilihan model terbaik.',
    responsibilities: [
      'Membersihkan data portofolio pinjaman, menangani nilai hilang dan ketimpangan kelas, serta merekayasa fitur risiko prediktif.',
      'Melatih dan membandingkan beberapa model klasifikasi menggunakan metrik evaluasi risiko kredit standar.',
      'Memilih model terbaik berdasarkan performa klasifikasi pada data uji serta kemudahan interpretasi bisnis.',
    ],
    achievement:
      'Menghasilkan pipeline credit risk scoring yang terstruktur dan tervalidasi pada tolok ukur klasifikasi komparatif.',
  },
  'applied-ai-engineering': {
    type: 'Rekayasa',
    position: 'Applied AI Engineer',
    description:
      'Membangun dan mendokumentasikan sistem machine learning, computer vision, dan retrieval-augmented generation secara menyeluruh di balik FastAPI dan Streamlit.',
    responsibilities: [
      'Menghasilkan enam sistem AI terdokumentasi di bidang NLP, pemeliharaan prediktif, visi biometrik, dan RAG multimodal, termasuk dua karya peraih penghargaan.',
      'Menggabungkan teks IndoBERT, citra MobileNetV3-Small, dan audio Wav2Vec2 dengan late fusion serta pseudo-labeling hingga mencapai akurasi 95,72%.',
      'Menerapkan pipeline RAG multimodal untuk Laporan Tahunan Bank Mandiri menggunakan FastAPI, ChromaDB, embedding multibahasa HuggingFace, dan Streamlit.',
    ],
    achievement:
      'Merilis enam studi kasus AI/ML lengkap, termasuk peraih 2nd Runner-Up (2025) dan 2nd Honorable Mention (2026).',
  },
  'dicoding-program': {
    type: 'Program Pelatihan',
    position: 'Kohort Machine Learning & Data Science',
    description:
      'Menyelesaikan pelatihan terstruktur berbasis proyek yang berfokus pada rekayasa data Python, pembelajaran terawasi dan tak terawasi, deep learning, dan deployment model.',
    responsibilities: [
      'Melakukan analisis data eksploratif, prapemrosesan fitur, dan pemodelan ML klasik dengan Scikit-learn dan Pandas.',
      'Melatih model klasifikasi citra dan sekuens deep learning dengan PyTorch dan TensorFlow beserta notebook evaluasi yang dapat direproduksi.',
      'Membangun dasbor analitik interaktif dan pipeline submission yang lolos kriteria tinjauan kode otomatis.',
    ],
    achievement:
      'Menyelesaikan jalur kurikulum inti Data Science dan Machine Learning dengan proyek terverifikasi.',
  },
};

export function Experience() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="experience"
      className="border-y border-[#E2E8F0] bg-[#FFFFFF] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#1E293B]/40"
    >
      <Container>
        <SectionHeading
          eyebrow={t('Experience', 'Pengalaman')}
          title={t(
            'Research, industry experience, and applied engineering.',
            'Riset, pengalaman industri, dan rekayasa terapan.'
          )}
          description={t(
            'Clear distinction between academic research, industry internship work, independent builds, and cohort training.',
            'Pemisahan yang jelas antara riset akademik, pengalaman magang industri, proyek independen, dan program pelatihan.'
          )}
        />

        <div className="mt-12 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] dark:divide-slate-800 dark:border-slate-800">
          {experiences.map((item) => {
            const localized = lang === 'id' ? experienceIdMap[item.id] : undefined;
            const displayType = localized ? localized.type : item.type;
            const displayPosition = localized ? localized.position : item.position;
            const displayDescription = localized ? localized.description : item.description;
            const displayResponsibilities = localized
              ? localized.responsibilities
              : item.responsibilities;
            const displayAchievement = localized
              ? localized.achievement
              : item.achievements[0];

            return (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left timeline column */}
                <div className="lg:col-span-4">
                  <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    {displayType}
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-medium text-[#111827] tabular-nums dark:text-[#F8FAFC]">
                    {item.period}
                  </p>
                  <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
                    {item.organization} · {item.location}
                  </p>
                </div>

                {/* Right detail column */}
                <div className="lg:col-span-8">
                  <h3 className="font-display text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {displayPosition}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    {displayDescription}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#111827] dark:text-[#F8FAFC]">
                    {displayResponsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {displayAchievement && (
                    <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#0F172A]">
                      <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                        {t('Key Outcome', 'Hasil Utama')}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                        {displayAchievement}
                      </p>
                    </div>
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
