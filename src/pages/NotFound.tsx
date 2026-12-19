import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { LinkButton } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';

export function NotFound() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `404 · ${t('Page Not Found', 'Halaman Tidak Ditemukan')} | Andri Laksono`;
  }, [t]);

  return (
    <main className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center sm:p-12 dark:border-slate-800 dark:bg-[#1E293B]">
          <p className="font-mono text-sm font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
            404
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
            {t('Page not found', 'Halaman tidak ditemukan')}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            {t(
              'The page or case study route you requested does not exist or has been moved.',
              'Halaman atau rute studi kasus yang Anda minta tidak tersedia atau telah dipindahkan.'
            )}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LinkButton to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('Return Home', 'Kembali ke Beranda')}</span>
            </LinkButton>
            <LinkButton to="/#projects" variant="secondary">
              <span>{t('Browse Projects', 'Lihat Proyek')}</span>
            </LinkButton>
          </div>
        </div>
      </Container>
    </main>
  );
}
