import { useState } from 'react';
import { motion } from 'motion/react';
import { useLanyard } from '../../hooks/useLanyard';
import { LanyardStrap } from './LanyardStrap';
import { RotateCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { cn, scrollToSection } from '../../lib/utils';

const technicalExpertise = [
  'Machine Learning & Deep Learning',
  'Generative AI & RAG',
  'Data Analytics & Visualization',
  'Python & SQL',
  'Model Evaluation & Explainable AI',
];

const selectedAchievements = [
  '2nd Runner-Up · AI Research / Data Mining Competition (2025)',
  '2nd Honorable Mention · International Data Science (2026)',
  'Comparative XAI Research · Turbofan RUL Prediction',
];

export function LanyardCard() {
  const [imageFailed, setImageFailed] = useState(false);
  const { t } = useLanguage();
  const { x, y, swing, angle, flipped, flip, handlers } = useLanyard();

  return (
    <div className="relative w-full max-w-[300px] select-none lg:-mt-10">
      <div {...handlers} className="cursor-grab active:cursor-grabbing">
        <LanyardStrap x={x} y={y} />
        <motion.div
          style={{ x, y, rotateZ: swing, transformOrigin: '50% 17px', perspective: 1100 }}
          className="relative w-full"
        >
          <button
            type="button"
            aria-pressed={flipped}
            aria-label={t('Flip Andri Laksono’s badge', 'Balik kartu Andri Laksono')}
            onClick={flip}
            className="pointer-events-none absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
          />
          <motion.div
            style={{ transformStyle: 'preserve-3d', rotateY: angle }}
            className="relative grid w-full grid-cols-1"
          >
            {/* FRONT FACE OF LANYARD BADGE */}
            <div
              inert={flipped}
              style={{ backfaceVisibility: 'hidden' }}
              className={cn(
                'col-start-1 row-start-1 flex touch-pan-y flex-col justify-between overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] shadow-lg dark:border-slate-700 dark:bg-[#1E293B]',
                flipped ? 'pointer-events-none' : 'pointer-events-auto'
              )}
            >
              <div className="p-4 pt-3">
                {/* Punched Lanyard Slot Cutout */}
                <div data-grip className="mb-3 flex touch-none justify-center" aria-hidden="true">
                  <div className="h-2 w-12 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] shadow-inner dark:border-slate-700 dark:bg-[#0F172A]" />
                </div>

                {/* Header */}
                <div className="flex touch-none items-center justify-between border-b border-[#E2E8F0] pb-2 dark:border-slate-800">
                  <span className="font-display text-sm font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
                    {profile.monogram}
                  </span>
                  <span className="font-mono text-[10px] font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                    {t('PORTFOLIO', 'PORTOFOLIO')} · 2026
                  </span>
                </div>

                {/* Portrait */}
                <div className="mt-3 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] dark:border-slate-700 dark:bg-[#0F172A]">
                  {!imageFailed ? (
                    <img
                      src={profile.photo}
                      alt={`${profile.name} portrait`}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="touch-none aspect-[4/3.65] w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex aspect-[4/3.65] w-full flex-col items-center justify-center bg-[#F8FAFC] dark:bg-[#0F172A]">
                      <span className="font-display text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
                        {profile.monogram}
                      </span>
                      <span className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {profile.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Identity */}
                <div className="mt-3.5">
                  <h2 className="font-display text-lg font-bold tracking-wide text-[#111827] dark:text-[#F8FAFC]">
                    {profile.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {profile.role}
                  </p>

                  <div className="mt-2.5 border-t border-[#E2E8F0] pt-2.5 dark:border-slate-800">
                    <p className="text-[11.5px] font-semibold text-[#111827] dark:text-[#F8FAFC]">
                      {profile.education.institution}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#475569] dark:text-[#CBD5E1]">
                      {t('Computer Science · GPA', 'Informatika · IPK')} {profile.education.gpa}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="mx-4 flex items-center justify-between border-t border-[#E2E8F0] py-2.5 text-[10px] text-[#64748B] dark:border-slate-800 dark:text-[#94A3B8]">
                  <span className="font-mono">{profile.location}</span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <RotateCw className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{t('Swipe to flip', 'Geser untuk balik')}</span>
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
              </div>
            </div>

            {/* BACK FACE OF LANYARD BADGE */}
            <div
              inert={!flipped}
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className={cn(
                'col-start-1 row-start-1 flex touch-pan-y flex-col justify-between overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] shadow-lg dark:border-slate-700 dark:bg-[#1E293B]',
                flipped ? 'pointer-events-auto' : 'pointer-events-none'
              )}
            >
              <div className="p-4 pt-3">
                {/* Punched Lanyard Slot Cutout */}
                <div data-grip className="mb-3 flex touch-none justify-center" aria-hidden="true">
                  <div className="h-2 w-12 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] shadow-inner dark:border-slate-700 dark:bg-[#0F172A]" />
                </div>

                <div className="flex touch-none items-center justify-between border-b border-[#E2E8F0] pb-2 dark:border-slate-800">
                  <span className="font-display text-sm font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
                    {profile.monogram}
                  </span>
                  <span className="font-mono text-[10px] font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                    {t('PORTFOLIO', 'PORTOFOLIO')} · 2026
                  </span>
                </div>

                {/* TECHNICAL EXPERTISE */}
                <div className="mt-3 touch-none">
                  <h3 className="font-mono text-[10px] font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                    {t('TECHNICAL SKILLS', 'KEAHLIAN TEKNIS')}
                  </h3>
                  <ul className="mt-1.5 space-y-1.5 text-[11px] leading-tight text-[#111827] dark:text-[#F8FAFC]">
                    {technicalExpertise.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span
                          className="h-1 w-1 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* SELECTED ACHIEVEMENTS */}
                <div className="mt-3.5 border-t border-[#E2E8F0] pt-3 dark:border-slate-800">
                  <h3 className="font-mono text-[10px] font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                    {t('AWARDS & RESEARCH', 'PRESTASI & RISET')}
                  </h3>
                  <ul className="mt-1.5 space-y-1.5 text-[10.5px] leading-snug text-[#111827] dark:text-[#F8FAFC]">
                    {selectedAchievements.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#64748B] dark:bg-[#94A3B8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* CONNECT WITH ME */}
                <div className="mx-4 border-t border-[#E2E8F0] py-2.5 dark:border-slate-800">
                  <p className="font-mono text-[9.5px] font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    {t('CONTACT', 'KONTAK')}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px] font-medium">
                    <div
                      className="flex items-center gap-1.5 text-[#111827] dark:text-[#F8FAFC]"
                    >
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        GitHub
                      </a>
                      <span aria-hidden="true" className="text-[#64748B]">
                        ·
                      </span>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        LinkedIn
                      </a>
                      <span aria-hidden="true" className="text-[#64748B]">
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          scrollToSection('projects');
                        }}
                        className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                      >
                        Portfolio
                      </button>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                      <RotateCw className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>{t('Swipe', 'Geser')}</span>
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
