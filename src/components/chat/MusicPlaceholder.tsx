import { Music2 } from 'lucide-react';

export function MusicPlaceholder() {
  return (
    <div className="hidden items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-xs text-slate-500 ring-1 ring-white/80 xl:flex">
      <Music2 className="h-4 w-4" />
      <span>音乐位已预留</span>
    </div>
  );
}
