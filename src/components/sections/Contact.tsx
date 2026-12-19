import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { downloadCvFile } from '../../lib/utils';
import { Container } from '../layout/Container';
import { AnchorButton } from '../ui/Button';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback handled silently; mailto link remains directly clickable
    }
  };

  return (
    <section id="contact" className="py-14">
      <Container>
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-12 dark:border-slate-800 dark:bg-[#1E293B]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                {t('Contact', 'Kontak')}
              </p>
              <h2 className="mt-2.5 font-display text-[30px] font-bold leading-tight tracking-tight text-[#111827] sm:text-[38px] dark:text-[#F8FAFC] [text-wrap:balance]">
                {t('Get in touch', 'Hubungi saya')}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#64748B] sm:text-base dark:text-[#94A3B8]">
                {t(
                  'Hiring an AI Engineer or Data Scientist? Email me to discuss the role.',
                  'Sedang mencari AI Engineer atau Data Scientist? Kirim email untuk mendiskusikan posisi yang tersedia.'
                )}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <AnchorButton href={`mailto:${profile.email}`} variant="primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Send Email', 'Kirim Email')}</span>
                </AnchorButton>

                <AnchorButton
                  href={profile.cvPath}
                  download={profile.cvFileName}
                  onClick={(e) => {
                    e.preventDefault();
                    void downloadCvFile(profile.cvPath, profile.cvFileName);
                  }}
                  variant="secondary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Download CV', 'Unduh CV')}</span>
                </AnchorButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F172A]">
                <div className="flex items-center justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {t('Direct Email', 'Email Langsung')}
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 block truncate font-mono text-sm font-medium text-[#111827] hover:text-[#2563EB] dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t('Copy email address', 'Salin alamat email')}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#111827] hover:border-[#CBD5E1] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                        <span>{t('Copied', 'Disalin')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t('Copy', 'Salin')}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-[#FFFFFF] dark:hover:bg-[#1E293B]"
                >
                  <div>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">LinkedIn</p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                      linkedin.com/in/andrilaksono
                    </p>
                  </div>
                  <Linkedin className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-[#FFFFFF] dark:hover:bg-[#1E293B]"
                >
                  <div>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">GitHub</p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                      github.com/andriilaksono
                    </p>
                  </div>
                  <Github className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
