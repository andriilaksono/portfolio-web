import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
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
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [imageFailed, setImageFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 18, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateZ = useTransform(smoothX, [-0.5, 0.5], [3, -3]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    pointerStartX.current = null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(deltaX) > 28) {
      setFlipDirection(deltaX > 0 ? 1 : -1);
      setFlipped((prev) => !prev);
      return;
    }

    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      const clickedRightHalf = e.clientX - rect.left >= rect.width / 2;
      setFlipDirection(clickedRightHalf ? 1 : -1);
    }
    setFlipped((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipDirection(1);
      setFlipped((prev) => !prev);
    }
  };

  const stopCardFlip = (e: React.PointerEvent | React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="relative flex w-full max-w-[300px] flex-col items-center select-none">
      {/* Woven Lanyard Strap + Swivel Clasp Assembly */}
      <div className="relative z-10 flex flex-col items-center" aria-hidden="true">
        <div className="relative h-7 w-9 overflow-hidden rounded-t-sm border-x border-[#1E293B] bg-[#111827] shadow-xs dark:border-slate-600 dark:bg-[#0B1120]">
          <div
            className="h-full w-full opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(255,255,255,0.22) 3px, rgba(255,255,255,0.22) 4px)',
            }}
          />
          <div className="absolute inset-y-0 left-1/2 w-[2.5px] -translate-x-1/2 bg-[#2563EB] dark:bg-[#60A5FA]" />
          <span className="absolute inset-x-0 bottom-1 text-center font-mono text-[7px] font-medium tracking-widest text-white/80">
            AL.
          </span>
        </div>

        <div className="h-1.5 w-10 rounded-sm border border-slate-400 bg-gradient-to-b from-slate-200 to-slate-400 shadow-xs dark:border-slate-500 dark:from-slate-500 dark:to-slate-700" />
        <div className="h-2.5 w-2.5 rounded-full border-2 border-slate-400 bg-transparent dark:border-slate-500" />
        <div className="-mt-1 h-2.5 w-1.5 rounded-full border border-slate-400 bg-gradient-to-b from-slate-100 to-slate-300 dark:border-slate-500 dark:from-slate-400 dark:to-slate-600" />
      </div>

      {/* Swinging Interactive 3D PVC ID Card */}
      <motion.div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? t(
                'Showing back of Andri Laksono ID badge. Click or swipe to view front.',
                'Menampilkan sisi belakang kartu ID Andri Laksono. Klik atau geser untuk melihat sisi depan.'
              )
            : t(
                'Showing front of Andri Laksono ID badge. Click or swipe to view expertise and achievements.',
                'Menampilkan sisi depan kartu ID Andri Laksono. Klik atau geser untuk melihat keahlian dan pencapaian.'
              )
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={
          shouldReduceMotion
            ? undefined
            : {
                transformOrigin: 'top center',
                rotateZ,
                rotateX: tiltX,
                rotateY: tiltY,
                transformPerspective: 1000,
              }
        }
        initial={shouldReduceMotion ? false : { rotateZ: -2 }}
        animate={shouldReduceMotion ? undefined : { rotateZ: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 12 }}
        className="relative -mt-1.5 w-full touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#60A5FA]"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 * flipDirection : 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 190, damping: 22 }
          }
          style={{ transformStyle: 'preserve-3d' }}
          className="relative grid w-full grid-cols-1"
        >
          {/* FRONT FACE OF LANYARD BADGE */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className={cn(
              'col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] shadow-lg dark:border-slate-700 dark:bg-[#1E293B]',
              flipped ? 'pointer-events-none' : 'pointer-events-auto'
            )}
          >
            <div className="p-4 pt-3">
              {/* Punched Lanyard Slot Cutout */}
              <div className="mb-3 flex justify-center" aria-hidden="true">
                <div className="h-2 w-12 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] shadow-inner dark:border-slate-700 dark:bg-[#0F172A]" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 dark:border-slate-800">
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
                    className="aspect-[4/3.65] w-full object-cover object-top"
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
                  <span>{t('Flip for more', 'Balik untuk detail')}</span>
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
            </div>
          </div>

          {/* BACK FACE OF LANYARD BADGE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className={cn(
              'col-start-1 row-start-1 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] shadow-lg dark:border-slate-700 dark:bg-[#1E293B]',
              flipped ? 'pointer-events-auto' : 'pointer-events-none'
            )}
          >
            <div className="p-4 pt-3">
              {/* Punched Lanyard Slot Cutout */}
              <div className="mb-3 flex justify-center" aria-hidden="true">
                <div className="h-2 w-12 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] shadow-inner dark:border-slate-700 dark:bg-[#0F172A]" />
              </div>

              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 dark:border-slate-800">
                <span className="font-display text-sm font-bold tracking-tight text-[#111827] dark:text-[#F8FAFC]">
                  {profile.monogram}
                </span>
                <span className="font-mono text-[10px] font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                  {t('PORTFOLIO', 'PORTOFOLIO')} · 2026
                </span>
              </div>

              {/* TECHNICAL EXPERTISE */}
              <div className="mt-3">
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
                    onPointerDown={stopCardFlip}
                    onPointerUp={stopCardFlip}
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
                    <span>{t('Flip', 'Balik')}</span>
                  </span>
                </div>
              </div>
              <div className="h-1.5 w-full bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
