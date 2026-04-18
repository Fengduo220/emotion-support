import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-shell px-4 py-6">
      <div className="w-full max-w-xl rounded-[36px] bg-white/85 p-10 text-center shadow-panel ring-1 ring-white/80">
        <div className="flex justify-center">
          <Logo compact />
        </div>
        <div className="mt-8 text-5xl font-semibold text-ink">404</div>
        <p className="mt-4 text-sm leading-7 text-slate-500">这个页面没有被安放在当前 demo 的路径里。你可以回到首页继续体验聊天流程。</p>
        <Link to="/" className="mt-8 inline-block">
          <Button>返回首页</Button>
        </Link>
      </div>
    </main>
  );
}
