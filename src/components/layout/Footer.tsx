import { ArrowUp } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { scrollToSection } from '../../lib/utils';
import { Container } from './Container';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleLink = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    scrollToSection(sectionId);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-10 dark:border-slate-800 dark:bg-[#0F172A]">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
            {profile.name}
          </p>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {profile.role} · {profile.location} · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          <button
            type="button"
            onClick={() => handleLink('about')}
            className="hover:text-[#111827] dark:hover:text-[#F8FAFC] cursor-pointer"
          >
            {t('About', 'Tentang')}
          </button>
          <button
            type="button"
            onClick={() => handleLink('projects')}
            className="hover:text-[#111827] dark:hover:text-[#F8FAFC] cursor-pointer"
          >
            {t('Projects', 'Proyek')}
          </button>
          <button
            type="button"
            onClick={() => handleLink('experience')}
            className="hover:text-[#111827] dark:hover:text-[#F8FAFC] cursor-pointer"
          >
            {t('Experience', 'Pengalaman')}
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#111827] dark:hover:text-[#F8FAFC]"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#111827] dark:hover:text-[#F8FAFC]"
          >
            LinkedIn
          </a>
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('Back to top', 'Kembali ke atas')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#CBD5E1] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC] cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Top', 'Atas')}</span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
