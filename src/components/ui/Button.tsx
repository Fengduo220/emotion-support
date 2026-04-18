import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-slate-700 disabled:bg-slate-300 disabled:shadow-none',
  secondary:
    'bg-white/80 text-ink ring-1 ring-line hover:bg-white disabled:bg-white/60 disabled:text-slate-400',
  ghost: 'bg-transparent text-ink hover:bg-white/60',
};

export function Button({ children, className, variant = 'primary', ...props }: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-medium transition duration-200 disabled:cursor-not-allowed',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
