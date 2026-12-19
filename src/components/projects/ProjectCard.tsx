import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ProjectCaseStudy } from '../../types/portfolio';
import { copy } from '../../data/copy';

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();
  const [en, id, result, hasil] = copy[project.id];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] dark:border-slate-800 dark:bg-[#1E293B] dark:hover:border-slate-700">
      <Link to={`/projects/${project.slug}/`} tabIndex={-1} aria-label={project.title}
        className="block aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={`/assets/covers/${project.visualType}.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {/* Zero-pill unboxed metadata kicker */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">
            {project.primaryCategory}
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

        <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-tight text-[#111827] dark:text-[#F8FAFC]">
          <Link
            to={`/projects/${project.slug}/`}
            className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          {t(en, id)}
        </p>

        <p className="mt-5 font-semibold text-blue-700 dark:text-blue-300">{t(result, hasil)}</p>
        {/* Unboxed tech stack with middot separators */}
        <p className="mt-4 font-mono text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          {project.technologies.slice(0, 3).join(' · ')}
        </p>

        {/* Card footer actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <Link
            to={`/projects/${project.slug}/`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>{t('View Case Study', 'Lihat Studi Kasus')}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {!project.links.github.includes("?tab=") && <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Repository', 'Repositori')}</span>
          </a>}
        </div>
      </div>
    </article>
  );
}
