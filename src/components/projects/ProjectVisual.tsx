import { BookOpen, ChartNoAxesCombined, FileSearch, GraduationCap, MapPinned, MessagesSquare, Plane, ScanText, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectCaseStudy } from '../../types/portfolio';

type Visual = ProjectCaseStudy['visualType'];

const notebooks: Partial<Record<Visual, string>> = {
  turbofan: 'rul-prediction-turbofan-cmapss/blob/main/notebook/05_comparison_visualization.ipynb',
  'anti-spoofing': 'face-anti-spoofing-detection/blob/main/Notebook/02_Training_ConvNeXtV2_Endgame.ipynb',
};

// Recorded notebook outputs, ordered by FD001-FD004 and training epoch respectively.
const scores = [[0.808, 0.864], [0.695, 0.730], [0.724, 0.825], [0.693, 0.625]];
const accuracy = [88.11, 91.89, 92.97, 95.14, 95.68, 96.22, 95.14, 96.76];

const workflows = {
  'multimodal-rag': [
    [ScanText, 'Read text, tables and charts', 'Baca teks, tabel, dan grafik', 'PDF'],
    [FileSearch, 'Retrieve relevant pages', 'Cari halaman yang relevan', 'ChromaDB'],
    [MessagesSquare, 'Answer with citations', 'Jawab dengan rujukan', 'Streamlit'],
  ],
  'rice-supply': [
    [MapPinned, 'Group similar regions', 'Kelompokkan wilayah', 'K-Means'],
    [ChartNoAxesCombined, 'Identify risk factors', 'Telusuri faktor risiko', 'XGBoost + SHAP'],
    [SlidersHorizontal, 'Test supply disruptions', 'Uji gangguan pasokan', 'Simulator'],
  ],
  'aviation-bot': [
    [Plane, 'Decode weather reports', 'Baca laporan cuaca', 'METAR / TAF'],
    [BookOpen, 'Explain aviation concepts', 'Pelajari teori penerbangan', 'Gemini'],
    [GraduationCap, 'Practice with quizzes', 'Latihan soal', 'Quiz'],
  ],
} as const;

export function ProjectVisual({ project, detailed = false }: { project: ProjectCaseStudy; detailed?: boolean }) {
  const { t } = useLanguage();
  const type = project.visualType;
  const source = notebooks[type];
  const title = {
    turbofan: t('Engine life prediction', 'Prediksi umur mesin'),
    'fake-news': t('News classification accuracy', 'Akurasi klasifikasi berita'),
    'anti-spoofing': t('Validation accuracy', 'Akurasi validasi'),
    'multimodal-rag': t('Annual report search', 'Pencarian laporan tahunan'),
    'rice-supply': t('Rice seed supply risk', 'Risiko pasokan benih padi'),
    'aviation-bot': t('Aviation study assistant', 'Asisten belajar penerbangan'),
  }[type];
  const number = (n: number, digits: number) => t(n.toFixed(digits), n.toFixed(digits).replace('.', ','));
  const caption = {
    turbofan: t('Bi-LSTM scored higher on three subsets. XGBoost led on FD004.', 'Bi-LSTM unggul pada tiga subset. XGBoost unggul pada FD004.'),
    'fake-news': t('Adding images and audio improved accuracy by 4.32 percentage points.', 'Penambahan gambar dan audio meningkatkan akurasi sebesar 4,32 poin persentase.'),
    'anti-spoofing': t('Validation accuracy peaked at 96.76% in epoch 8.', 'Akurasi validasi tertinggi mencapai 96,76% pada epoch ke-8.'),
    'multimodal-rag': t('Each answer links back to the relevant pages in Bank Mandiri’s report.', 'Setiap jawaban merujuk ke halaman terkait dalam laporan Bank Mandiri.'),
    'rice-supply': t('The simulator compares how supply shocks affect different regions.', 'Simulator membandingkan dampak gangguan pasokan di berbagai wilayah.'),
    'aviation-bot': t('Students can ask questions and check their understanding with practice quizzes.', 'Pengguna dapat bertanya dan menguji pemahaman melalui latihan soal.'),
  }[type];
  const points = accuracy.map((value, i) => [60 + i * 55, 221 - (value - 85) * 10]);
  return (
    <figure data-visual={type} className="flex h-full flex-col justify-center bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <svg viewBox="0 0 480 270" role="img" aria-label={title} className="block w-full shrink-0 fill-current text-[16px]">
        <text x="26" y="40" fontSize="23" fontWeight="700" className="font-display">{title}</text>
        <path d="M26 58H454" className="stroke-slate-200 dark:stroke-slate-700" />
        {type === 'turbofan' ? (
          <>
            <text x="26" y="84" fontWeight="600">R²</text>
            <g fontSize="15">
              <circle cx="238" cy="79" r="5" fill="#94a3b8" /><text x="250" y="84">XGBoost</text>
              <circle cx="360" cy="79" r="5" fill="#2563eb" /><text x="372" y="84">Bi-LSTM</text>
            </g>
            {scores.map((pair,i) => (
              <g key={i} transform={`translate(${38+i*108},226)`}>
                {pair.map((value,j) => (
                  <g key={j} transform={`translate(${j*46},0)`}>
                    <rect x="7" width="32" y={-value*128} height={value*128} rx="3" fill={j ? '#2563eb' : '#94a3b8'} />
                    <text x="23" y={-value*128-7} textAnchor="middle" fontSize="14" className="tabular-nums">{number(value,3)}</text>
                  </g>
                ))}
                <text x="46" y="24" textAnchor="middle" className="font-mono">FD00{i+1}</text>
              </g>
            ))}
          </>
        ) : type === 'fake-news' ? (
          <>
            {[t('Text only','Teks saja'),t('Text, images and audio','Teks, gambar, dan audio')].map((label,i) => {
              const score = parseFloat(project.metrics[1-i].value);
              return <g key={label} transform={`translate(26,${104+i*91})`}>
                <text fontSize="18">{label}</text>
                <text x="428" textAnchor="end" fontWeight="700" fontSize="20">{number(score,2)}%</text>
                <rect y="15" width="428" height="18" rx="5" className="fill-slate-200 dark:fill-slate-700" />
                <rect y="15" width={428*score/100} height="18" rx="5" fill={i ? '#2563eb' : '#94a3b8'} />
              </g>;
            })}
          </>
        ) : type === 'anti-spoofing' ? (
          <>
            {[85,90,95,100].map(n => <g key={n} transform={`translate(0,${221-(n-85)*10})`}>
              <text x="49" y="5" textAnchor="end" fontSize="14">{n}%</text>
              <path d="M60 0H445" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
            </g>)}
            <polyline points={points.join(' ')} fill="none" stroke="#2563eb" strokeWidth="3" />
            {points.map(([x,y],i) => <g key={i}>
              <circle cx={x} cy={y} r="5" fill="#2563eb" stroke="white" strokeWidth="1.5"><title>{number(accuracy[i], 2) + '%'}</title></circle>
              <text x={x} y="240" textAnchor="middle">{i+1}</text>
            </g>)}
            <text x="445" y="90" textAnchor="end" fontWeight="700">{number(accuracy[7],2)}%</text>
            <text x="250" y="262" textAnchor="middle" fontSize="14">Epoch</text>
          </>
        ) : workflows[type].map(([Icon,en,id,tech],i) => (
          <g key={tech} transform={`translate(26,${94+i*66})`}>
            {i<2 && <path d="M20 22V44" className="stroke-slate-300 dark:stroke-slate-600" />}
            <circle cx="20" r="20" className="fill-blue-100 dark:fill-blue-950" />
            <Icon x={9} y={-11} size={22} className="text-blue-700 dark:text-blue-300" fill="none" />
            <text x="54" y="6" fontSize="17" fontWeight="600">{t(en,id)}</text>
            <text x="428" y="5" textAnchor="end" fontSize="14" className="font-mono fill-slate-600 dark:fill-slate-300">{tech}</text>
          </g>
        ))}
      </svg>
      {detailed && <figcaption className="mx-5 border-t border-slate-200 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-300">
        {caption}{' '}
        {source && <a className="text-blue-700 underline underline-offset-4 dark:text-blue-300" href={`https://github.com/andriilaksono/${source}`} target="_blank" rel="noreferrer">{t('View notebook','Lihat notebook')}</a>}
      </figcaption>}
    </figure>
  );
}
