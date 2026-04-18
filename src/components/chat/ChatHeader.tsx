import { Logo } from '@/components/common/Logo';
import { MusicPlaceholder } from './MusicPlaceholder';
import { UserMenu } from './UserMenu';

export function ChatHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/70 px-6 py-5 md:px-8">
      <div className="flex items-center gap-4">
        <Logo compact />
        <div className="hidden rounded-full bg-shell px-3 py-2 text-xs text-slate-500 lg:block">
          文本主输出 · 国画低频异步返回
        </div>
      </div>
      <div className="flex items-center gap-3">
        <MusicPlaceholder />
        <UserMenu />
      </div>
    </header>
  );
}
