import { LogOut, RotateCcw, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useChatStore } from '@/stores/chatStore';

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const resetConversation = useChatStore((state) => state.resetConversation);
  const navigate = useNavigate();

  const handleLogout = () => {
    setOpen(false);
    logout();
    resetConversation();
    navigate('/login', { replace: true });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-3 rounded-full bg-white/80 px-3 py-2 text-left ring-1 ring-line transition hover:bg-white"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-sm font-semibold text-ink">
          {user?.avatar ?? '静'}
        </div>
        <div className="hidden text-sm xl:block">
          <div className="font-medium text-ink">{user?.name ?? 'Demo 用户'}</div>
          <div className="text-xs text-slate-500">{user?.account ?? 'demo@jingmo.app'}</div>
        </div>
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] z-20 w-56 rounded-3xl bg-white p-2 shadow-panel ring-1 ring-line">
          <div className="rounded-2xl px-3 py-3 text-sm text-slate-600">
            <div className="mb-1 flex items-center gap-2 font-medium text-ink">
              <UserRound className="h-4 w-4" />
              当前用户
            </div>
            <div className="text-xs leading-5 text-slate-500">
              {user?.name ?? '当前用户'} · 当前登录状态已保存在浏览器本地。
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              resetConversation();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-sm text-ink transition hover:bg-shell"
          >
            <RotateCcw className="h-4 w-4" />
            重新开始对话
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-sm text-rose-500 transition hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" />
            退出登录
          </button>
        </div>
      ) : null}
    </div>
  );
}