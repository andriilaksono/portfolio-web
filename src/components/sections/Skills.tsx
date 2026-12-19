import { useLanguage } from '../../context/LanguageContext';
import { skillGroups } from '../../data/skills';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const categoryTranslations: Record<string, string> = {
  '01. Programming & Data': '01. Pemrograman & Data',
  '02. Machine Learning & Deep Learning': '02. Machine Learning & Deep Learning',
  '03. Generative & Multimodal AI': '03. AI Generatif & Multimodal',
  '04. Computer Vision': '04. Computer Vision',
  '05. Development & Deployment': '05. Pengembangan & Deployment',
  '06. Tools & Infrastructure': '06. Perkakas & Infrastruktur',
};

export function Skills() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="skills"
      className="border-y border-[#E2E8F0] bg-[#FFFFFF] py-20 sm:py-24 dark:border-slate-800 dark:bg-[#1E293B]/40"
    >
      <Container>
        <SectionHeading
          eyebrow={t('Technical Stack', 'Technical Stack')}
          title={t(
            'Technologies and tools I use to build AI-driven solutions.',
            'Teknologi dan perangkat yang saya gunakan untuk membangun solusi berbasis AI.'
          )}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const localizedTitle = categoryTranslations[group.category];
            return (
              <div
                key={group.category}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#0F172A]"
              >
                <div className="border-b border-[#E2E8F0] pb-3.5 dark:border-slate-800">
                  <h3 className="font-display text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {lang === 'id' && localizedTitle ? localizedTitle : group.category}
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-[#E2E8F0] dark:divide-slate-800">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 first:pt-0 last:pb-0 font-mono text-sm font-medium text-[#111827] dark:text-[#F8FAFC]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
