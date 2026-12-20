import { ArrowUp } from 'lucide-react';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { Container } from './Container';

export function Footer() {
  const { t } = useLanguage();
  const { navLinks, goToSection } = useSectionNavigation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-10 dark:border-slate-800 dark:bg-[#0F172A]">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-50">
              {profile.name}
            </p>
            <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
              {profile.role} &middot; {profile.location} &middot; &copy; {new Date().getFullYear()}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('Back to top', 'Kembali ke atas')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#CBD5E1] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC] cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Top', 'Atas')}</span>
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-4 text-sm font-medium text-slate-600 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:text-slate-300">
          <nav aria-label={t('Footer navigation', 'Navigasi kaki halaman')} className="flex flex-wrap gap-x-5 gap-y-1">
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => goToSection(id)}
                className="cursor-pointer py-2 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="flex gap-5">
            <a href={profile.github} target="_blank" rel="noreferrer" className="py-2 hover:text-blue-600 dark:hover:text-blue-400">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="py-2 hover:text-blue-600 dark:hover:text-blue-400">
              LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
