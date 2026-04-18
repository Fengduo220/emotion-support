import { APP_NAME } from '@/app/constants';
import { cn } from '@/utils/cn';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-white/60">
        <img src="/logo-mark.svg" alt={APP_NAME} className="h-10 w-10 object-contain" />
      </div>
      <div>
        <div className="text-base font-semibold tracking-[0.08em] text-ink">{APP_NAME}</div>
        {!compact ? <div className="text-xs text-slate-500">安静一点，也被接住一点</div> : null}
      </div>
    </div>
  );
}
