import { detailsId } from '../data/detailsId';
import { copy } from '../data/copy';
import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, FileText, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { ProjectVisual } from '../components/projects/ProjectVisual';
import { AnchorButton } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { getProjectBySlug, projects } from '../data/projects';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const { t, lang } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main className="py-12 sm:py-16">
      <Container>
        {/* Back Breadcrumb */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('Back to Projects', 'Kembali ke Proyek')}</span>
        </Link>

        {/* 1. Project Overview Header */}
        <header className="mt-8 border-b border-[#E2E8F0] pb-10 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {project.categories.join(' · ')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            {project.awardBadge && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#111827] dark:text-[#F8FAFC]">
                  {project.awardBadge}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-[32px] font-bold leading-tight tracking-tight text-[#111827] sm:text-[42px] dark:text-[#F8FAFC] [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg dark:text-[#94A3B8]">
            {t(copy[project.id][0], copy[project.id][1])}
          </p>

          {/* Overview metadata grid */}
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E2E8F0] pt-6 sm:grid-cols-4 dark:border-slate-800">
            <div>
              <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {t('Role', 'Peran')}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {t('Duration', 'Durasi')}
              </dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#111827] tabular-nums dark:text-[#F8FAFC]">
                {t(project.duration, project.duration.replace(/weeks?/i, 'minggu'))}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {t('Primary Stack', 'Teknologi Utama')}
              </dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                {project.technologies.slice(0, 3).join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {t('Key Outcome', 'Hasil Utama')}
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                {t(copy[project.id][2], copy[project.id][3])}
              </dd>
            </div>
          </dl>
        </header>

        {lang === "en" && <>
        {/* Hero Visual + Metrics Strip */}
        <section className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] lg:col-span-7 dark:border-slate-800 dark:bg-[#1E293B]">
            <ProjectVisual type={project.visualType} title={project.title} />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex-1 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 dark:border-slate-800 dark:bg-[#1E293B]"
              >
                <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                  {metric.label}
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-[#111827] tabular-nums dark:text-[#F8FAFC]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        </>}
        <div className="mt-16 space-y-14">
          {lang === 'id' ? detailsId[project.id].map((text, i) => (
            <section key={i} className="grid gap-4 border-t border-slate-200 pt-8 md:grid-cols-3 dark:border-slate-800">
              <h2 className="text-2xl font-semibold">{['Masalah', 'Pendekatan', 'Hasil'][i]}</h2>
              <p className="leading-8 md:col-span-2">{text}</p>
            </section>
          )) : <>
          {/* 2. Problem Statement & 3. Objectives */}
          <section className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 dark:border-slate-800">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t('01 · Problem & Objectives', '01 · Masalah & Tujuan')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {t('Why this problem matters', 'Mengapa masalah ini penting')}
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div>
                <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {t('Problem Statement', 'Rumusan Masalah')}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {project.problemStatement}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {t('Experiment & Engineering Objectives', 'Tujuan Eksperimen & Rekayasa')}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#111827] dark:text-[#F8FAFC]">
                  {project.objectives.map((obj, idx) => (
                    <li key={obj} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                        0{idx + 1}.
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4. Dataset & Data Processing */}
          <section className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 dark:border-slate-800">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t('02 · Data Engineering', '02 · Rekayasa Data')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {t('Dataset & Processing', 'Dataset & Prapemrosesan')}
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:grid-cols-2 dark:border-slate-800 dark:bg-[#1E293B]">
                <div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {t('Data Source', 'Sumber Data')}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                    {project.datasetProcessing.source}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {t('Scale & Structure', 'Skala & Struktur')}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                    {project.datasetProcessing.scale}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {t('Preprocessing Steps', 'Tahapan Prapemrosesan')}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {project.datasetProcessing.preprocessing.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                      />
                      <span className="text-[#111827] dark:text-[#F8FAFC]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {t('Feature Engineering', 'Rekayasa Fitur')}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {project.datasetProcessing.featureEngineering.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                      />
                      <span className="text-[#111827] dark:text-[#F8FAFC]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Methodology */}
          <section className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 dark:border-slate-800">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t('03 · Methodology', '03 · Metodologi')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {t('Architecture & Model Selection', 'Arsitektur & Pemilihan Model')}
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <p className="text-[15px] leading-relaxed text-[#111827] dark:text-[#F8FAFC]">
                {project.methodology.overview}
              </p>

              <div className="grid grid-cols-1 gap-4">
                {project.methodology.architectureChoices.map((choice) => (
                  <div
                    key={choice.name}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 dark:border-slate-800 dark:bg-[#1E293B]"
                  >
                    <h3 className="font-mono text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                      {choice.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {choice.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Implementation Pipeline */}
          <section className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 dark:border-slate-800">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t('04 · Implementation', '04 · Implementasi')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {t('Workflow & Pipeline', 'Alur Kerja & Pipeline')}
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <p className="text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                {project.implementation.workflowSummary}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.implementation.pipeline.map((stage) => (
                  <div
                    key={stage.step}
                    className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 dark:border-slate-800 dark:bg-[#1E293B]"
                  >
                    <div>
                      <p className="font-mono text-xs font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                        {t(`Stage ${stage.step}`, `Tahap ${stage.step}`)}
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                        {stage.detail}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-mono text-[11px] text-[#64748B] dark:border-slate-800 dark:text-[#94A3B8]">
                      {stage.tools.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Results & Evaluation */}
          <section className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 dark:border-slate-800">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t('05 · Results & Evaluation', '05 · Hasil & Evaluasi')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {t('Quantitative Benchmarks', 'Tolok Ukur Kuantitatif')}
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <p className="text-[15px] leading-relaxed text-[#111827] dark:text-[#F8FAFC]">
                {project.evaluation.summary}
              </p>

              {/* Model Comparison Table */}
              <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] dark:border-slate-800 dark:bg-[#1E293B]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-xs text-[#64748B] dark:border-slate-800 dark:text-[#94A3B8]">
                      <th className="px-4 py-3 font-medium">
                        {t('Model / Approach', 'Model / Pendekatan')}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t('Dataset Split', 'Pembagian Dataset')}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t('Primary Metric', 'Metrik Utama')}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t('Secondary', 'Sekunder')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
                    {project.evaluation.comparisonTable.map((row) => (
                      <tr key={row.model}>
                        <td className="px-4 py-3.5 font-medium text-[#111827] dark:text-[#F8FAFC]">
                          <div>{row.model}</div>
                          <div className="mt-0.5 text-xs font-normal text-[#64748B] dark:text-[#94A3B8]">
                            {row.notes}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                          {row.dataset}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                          {row.primaryMetric}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#111827] tabular-nums dark:text-[#F8FAFC]">
                          {row.secondaryMetric}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {t('Analytical Takeaways', 'Poin Analisis Utama')}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {project.evaluation.keyInsights.map((insight) => (
                    <li key={insight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                      />
                      <span className="text-[#111827] dark:text-[#F8FAFC]">{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 8. Challenges & Lessons Learned */}
          <section className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-10 lg:grid-cols-12 dark:border-slate-800">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t('06 · Reflections', '06 · Refleksi')}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC]">
                {t('Challenges & Lessons Learned', 'Tantangan & Pembelajaran')}
              </h2>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {project.challenges.map((item) => (
                <div
                  key={item.challenge}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 dark:border-slate-800 dark:bg-[#1E293B]"
                >
                  <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {t('Challenge', 'Tantangan')}: {item.challenge}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    {t('Resolution', 'Solusi')}: {item.resolution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          </>}
          {/* 9. Links & Navigation */}
          <section className="border-t border-[#E2E8F0] pt-10 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#1E293B]">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {t('Artifacts & Source Code', 'Artefak & Kode Sumber')}
                </h2>
                <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
                  {t(
                    'Explore more of my work on GitHub.',
                    'Lihat karya saya lainnya di GitHub.'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AnchorButton
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{project.links.github.includes('?tab=') ? t('GitHub profile', 'Profil GitHub') : t('GitHub Repository', 'Repositori GitHub')}</span>
                </AnchorButton>

                {project.links.notebook && (
                  <AnchorButton
                    href={project.links.notebook}
                    target="_blank"
                    rel="noreferrer"
                    variant="secondary"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t('Notebooks', 'Notebook')}</span>
                  </AnchorButton>
                )}

                {project.links.demo && (
                  <AnchorButton
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    variant="secondary"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{t('Live Demo', 'Demo Langsung')}</span>
                  </AnchorButton>
                )}
              </div>
            </div>

            {/* Previous / Next Case Study */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {prevProject ? (
                <Link
                  to={`/projects/${prevProject.slug}/`}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB]/50 dark:border-slate-800 dark:bg-[#1E293B] dark:hover:border-[#60A5FA]/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('Previous Case Study', 'Studi Kasus Sebelumnya')}</span>
                  </span>
                  <span className="mt-2 font-display text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {prevProject.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}/`}
                  className="flex flex-col items-end justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 text-right transition-colors hover:border-[#2563EB]/50 dark:border-slate-800 dark:bg-[#1E293B] dark:hover:border-[#60A5FA]/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    <span>{t('Next Case Study', 'Studi Kasus Berikutnya')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 font-display text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
