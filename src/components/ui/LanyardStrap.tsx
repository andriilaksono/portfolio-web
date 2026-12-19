import { motion, useTransform, type MotionValue } from 'motion/react';

type StrapProps = { x: MotionValue<number>; y: MotionValue<number> };

// The ends stay anchored above the badge. Only the clasp follows the pointer.
function Ribbon({ x, y, side }: StrapProps & { side: -1 | 0 | 1 }) {
  const mobile = side === 0;
  const path = useTransform(() => {
    if (mobile) {
      const end = 150 + x.get();
      const height = 81 + y.get();
      const bend = (height - 18) * 0.4;
      return `M150 18 C150 ${18 + bend}, ${end} ${height - bend}, ${end} ${height}`;
    }
    const top = -72;
    const start = 150 + side * 60;
    const end = 150 + x.get() + side * 3;
    const bottom = 150 + y.get();
    // A raised badge loosens both ribbons. Sideways pulls loosen the nearer one.
    const slack = Math.max(0, side * x.get() * 0.24 - y.get() * 0.45);
    const bend = (start + end) / 2 + side * slack;
    return `M ${start} ${top} Q ${bend} ${(bottom + top) / 2} ${end} ${bottom}`;
  });

  return (
    <g fill="none">
      <motion.path d={path} stroke="#09162d" strokeWidth={mobile ? 23 : 13} />
      <motion.path d={path} stroke={side < 0 ? '#1d3880' : '#2754ba'} strokeWidth={mobile ? 21 : 12} />
      <motion.path d={path} stroke="#a6c8ff" strokeWidth={mobile ? 20 : 11} strokeDasharray=".65 1.6" opacity=".27" />
      <motion.path d={path} stroke="#0b1d46" strokeWidth={mobile ? 16 : 9} />
      <motion.path d={path} stroke="#809cce" strokeWidth={mobile ? 15 : 8} strokeDasharray=".5 1.5" opacity=".24" />
      <motion.path d={path} stroke="#c3dcff" strokeWidth={mobile ? 2 : 1.3} strokeDasharray="5 13" opacity=".8" />
    </g>
  );
}

export function LanyardStrap({ x, y }: StrapProps) {
  return (
    <div data-grip aria-hidden="true" className="relative h-[86px] touch-none lg:h-[170px]">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-slate-300 to-transparent lg:hidden dark:via-slate-600" />
      <svg width="300" height="104" className="absolute bottom-0 left-1/2 -translate-x-1/2 overflow-visible lg:hidden">
        <rect x="128" y="12" width="44" height="12" rx="6" className="fill-slate-200 stroke-slate-300 dark:fill-slate-700 dark:stroke-slate-600" />
        <rect x="133" y="15" width="34" height="6" rx="3" fill="#0b1428" />
        <Ribbon x={x} y={y} side={0} />
      </svg>
      <svg width="300" height="170" className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 overflow-visible lg:block">
        <Ribbon x={x} y={y} side={-1} />
        <Ribbon x={x} y={y} side={1} />
      </svg>
      <motion.div style={{ x, y }} className="absolute left-1/2 top-[calc(100%-34px)] z-10 -ml-4 w-8 lg:hidden">
        <div className="relative z-10 flex h-5 items-center justify-center rounded-[4px] border border-slate-700 bg-linear-to-b from-slate-600 via-slate-800 to-slate-950 font-mono text-[9px] font-bold text-white shadow-sm">AL.</div>
        <div className="mx-auto -mt-1 h-5 w-4 rounded-full border-[3px] border-slate-400 shadow-sm" />
        <div className="mx-auto -mt-2 h-6 w-2.5 rounded-full border border-slate-500 bg-linear-to-r from-slate-400 via-white to-slate-400 shadow-sm" />
      </motion.div>
      <motion.div style={{ x, y }} className="absolute left-1/2 top-[calc(100%-26px)] z-10 -ml-3 hidden w-6 lg:block">
        <div className="relative z-10 h-2 rounded-[2px] border border-slate-950 bg-linear-to-b from-slate-500 via-slate-800 to-black shadow-xs dark:border-slate-500" />
        <div className="mx-auto -mt-0.5 h-3.5 w-3 rounded-full border-2 border-slate-500 shadow-xs dark:border-slate-400" />
        <div className="mx-auto -mt-1.5 h-[32px] w-2 rounded-full border border-slate-600 bg-linear-to-r from-slate-400 via-white to-slate-500" />
        <div className="mx-auto -mt-3 h-3 w-8 -translate-x-1 rounded-[3px] border border-slate-900 bg-linear-to-b from-slate-600 via-slate-800 to-slate-950 shadow-sm dark:border-slate-500">
          <div className="mx-auto mt-0.5 size-1.5 rounded-full border border-slate-500 bg-slate-400" />
        </div>
      </motion.div>
    </div>
  );
}
