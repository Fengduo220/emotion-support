import type { InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'w-full rounded-2xl border border-line bg-white/85 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60',
        props.className,
      )}
    />
  );
}
