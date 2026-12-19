import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#0F172A] dark:hover:bg-[#93C5FD] border border-transparent',
  secondary:
    'bg-[#FFFFFF] text-[#111827] border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:border-slate-700 dark:hover:border-slate-600 dark:hover:bg-slate-800',
  ghost:
    'bg-transparent text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] border border-transparent',
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#60A5FA] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

interface BaseButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant = 'primary',
  children,
  className,
  ...props
}: BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = 'primary',
  children,
  className,
}: BaseButtonProps & { to: string }) {
  return (
    <Link to={to} className={cn(baseStyles, variantStyles[variant], className)}>
      {children}
    </Link>
  );
}

export function AnchorButton({
  variant = 'primary',
  children,
  className,
  ...props
}: BaseButtonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(baseStyles, variantStyles[variant], className)} {...props}>
      {children}
    </a>
  );
}
