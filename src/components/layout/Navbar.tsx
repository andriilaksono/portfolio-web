import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Theme } from '../../hooks/useTheme';
import { cn, downloadCvFile, scrollToSection } from '../../lib/utils';
import { Container } from './Container';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();
  const isHome = location.pathname === '/';

  const navLinks = [
    { id: 'home', label: t('Home', 'Beranda') },
    { id: 'projects', label: t('Projects', 'Proyek') },
    { id: 'about', label: t('Education & Skills', 'Pendidikan & Keahlian') },
    { id: 'experience', label: t('Experience', 'Pengalaman') },
    { id: 'research', label: t('Research', 'Riset') },
    { id: 'achievements', label: t('Awards', 'Prestasi') },
    { id: 'contact', label: t('Contact', 'Kontak') },
  ];

  const activeSection = useActiveSection(isHome ? navLinks.map(item => item.id) : []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === 'home') {
      if (!isHome || location.hash) navigate('/');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (!isHome || location.hash !== `#${sectionId}`) {
      navigate(`/#${sectionId}`);
      return;
    }
    scrollToSection(sectionId);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    handleNavClick('home');
  };

  return (
    <header
      onKeyDown={event => {
        if (mobileMenuOpen && event.key === 'Escape') {
          setMobileMenuOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}
      className={cn(
        'sticky top-0 z-40 h-[72px] w-full border-b transition-colors duration-150',
        scrolled
          ? 'border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0F172A]/95'
          : 'border-[#E2E8F0]/70 bg-[#F8FAFC]/90 backdrop-blur-sm dark:border-slate-800/70 dark:bg-[#0F172A]/90'
      )}
    >
      <Container className="flex h-full items-center justify-between gap-3 lg:gap-4">
        {/* Brand wordmark */}
        <a
          href={lang === "id" ? "/id/" : "/"}
          onClick={handleLogoClick}
          className="font-display text-xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          {profile.monogram}
        </a>

        {/* Navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-3 min-[1120px]:gap-5">
          {navLinks.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <button
                key={item.id} aria-current={isActive ? 'location' : undefined}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]',
                  isActive
                    ? 'text-[#111827] dark:text-[#F8FAFC]'
                    : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#2563EB] dark:bg-[#60A5FA]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right actions: Language switcher + Compact Dark Theme button + Download CV */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher (EN / ID) */}
          <div
            role="group"
            aria-label={t('Language selection', 'Pilihan bahasa')}
            className="inline-flex h-8 items-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-0.5 dark:border-slate-700 dark:bg-[#1E293B]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={cn(
                'rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer',
                lang === 'en'
                  ? 'bg-[#2563EB] text-white dark:bg-[#60A5FA] dark:text-[#0F172A]'
                  : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={cn(
                'rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer',
                lang === 'id'
                  ? 'bg-[#2563EB] text-white dark:bg-[#60A5FA] dark:text-[#0F172A]'
                  : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              )}
            >
              ID
            </button>
          </div>

          {/* Compact Dark Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? t('Switch to light theme', 'Ubah ke tema terang')
                : t('Switch to dark theme', 'Ubah ke tema gelap')
            }
            title={
              theme === 'dark'
                ? t('Light theme', 'Tema terang')
                : t('Dark theme', 'Tema gelap')
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] transition-colors duration-150 hover:border-[#CBD5E1] hover:text-[#111827] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:border-slate-600 dark:hover:text-[#F8FAFC] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Download CV */}
          <a
            href={profile.cvPath}
            download={profile.cvFileName}
            onClick={(e) => {
              e.preventDefault();
              void downloadCvFile(profile.cvPath, profile.cvFileName);
            }}
            className="hidden lg:inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#111827] px-3.5 text-xs font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E293B] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Download CV', 'Unduh CV')}</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            id="menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? t('Close navigation menu', 'Tutup menu navigasi')
                : t('Open navigation menu', 'Buka menu navigasi')
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#111827] lg:hidden dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 pb-6 pt-4 shadow-lg max-h-[calc(100dvh-72px)] overflow-y-auto lg:hidden dark:border-slate-800 dark:bg-[#0F172A]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id} aria-current={isActive ? 'location' : undefined}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#F8FAFC] text-[#2563EB] dark:bg-[#1E293B] dark:text-[#60A5FA]'
                      : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC]'
                  )}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
            <a
              href={profile.cvPath}
              download={profile.cvFileName}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                void downloadCvFile(profile.cvPath, profile.cvFileName);
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#0F172A]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('Download CV', 'Unduh CV')}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
