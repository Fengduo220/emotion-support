import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        'min-h-[112px] w-full resize-none rounded-[24px] border border-line bg-white/90 px-4 py-3 text-sm leading-6 text-ink outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60',
        props.className,
      )}
    />
  );
}
