import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t('About', 'Tentang')}
              title={t(
                'Developing AI to solve real-world problems.',
                'Mengembangkan AI untuk memecahkan masalah nyata.'
              )}
            />
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-5 text-[15px] leading-[1.75] text-[#111827] sm:text-base dark:text-[#F8FAFC]">
              <p>
                {t(
                  profile.about.intro,
                  `Saya Andri Laksono, berlatar belakang Computer Science dari Universitas Amikom Yogyakarta dengan konsentrasi Big Data & Software Engineering (IPK ${profile.education.gpa}). Saya berfokus pada artificial intelligence dan data science, khususnya machine learning, deep learning, dan generative AI.`
                )}
              </p>
              <p className="text-[#64748B] dark:text-[#94A3B8]">
                {t(
                  profile.about.focus,
                  'Saya senang mengeksplorasi teknologi untuk menyelesaikan permasalahan nyata, mulai dari pengolahan data dan pengembangan model hingga implementasi sistem AI. Ketertarikan ini membawa saya pada berbagai proyek penelitian dan kompetisi, termasuk meraih 2nd Runner-Up AI Research / Data Mining Competition dan Honorable Mention International Data Science Competition.'
                )}
              </p>
              {profile.about.approach && (
                <p className="text-[#64748B] dark:text-[#94A3B8]">
                  {profile.about.approach}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
