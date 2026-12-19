import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <p className="text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
        {eyebrow}
      </p>
      <h2 className="mt-2.5 text-[28px] font-semibold leading-tight tracking-tight text-[#111827] dark:text-[#F8FAFC] sm:text-[32px] [text-wrap:balance]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
