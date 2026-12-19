import { MapPin, ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { downloadCvFile, scrollToSection } from '../../lib/utils';
import { Container } from '../layout/Container';
import { LanyardCard } from '../ui/LanyardCard';
import { AnchorButton, Button } from '../ui/Button';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-8 sm:py-10 lg:pb-16 dark:border-slate-800 dark:bg-[#0F172A]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Positioning & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                <MapPin className="size-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                {profile.location}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.05] tracking-tight">
                {profile.name}
              </h1>
              <p className="mt-3 font-display text-xl font-semibold tracking-tight text-blue-700 sm:text-3xl dark:text-blue-400">
                {profile.role}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {t(
                  'I build models that estimate aircraft engine life from sensor data. My award-winning news classifier combines text, images and audio to detect misinformation in Indonesian political news.',
                  'Saya memprediksi sisa umur mesin pesawat dari data sensor. Saya juga mengembangkan model yang menggabungkan teks, gambar, dan audio untuk mendeteksi berita politik palsu di Indonesia.'
                )}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => scrollToSection('projects')}
                >
                  <span>{t('View My Work', 'Lihat Karya Saya')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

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

              {/* Direct Recruiter Links */}
              <div className="flex flex-wrap items-center gap-5 border-t border-[#E2E8F0] pt-5 text-sm font-medium text-[#64748B] dark:border-slate-800 dark:text-[#94A3B8]">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#111827] dark:hover:text-[#F8FAFC] transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#111827] dark:hover:text-[#F8FAFC] transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#111827] dark:hover:text-[#F8FAFC] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </div>
            </div>
          </div>


          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <LanyardCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
