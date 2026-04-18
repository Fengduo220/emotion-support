import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { ArrowDownRight, HeartHandshake, Image as ImageIcon, Music4 } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { LoginForm } from '@/components/auth/LoginForm';

export function LoginPage() {
  const token = useAuthStore((state) => state.token);

  if (token) {
    return <Navigate to="/chat" replace />;
  }

  return (
    <main className="min-h-screen bg-shell px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl overflow-hidden rounded-[40px] bg-paper-wash ring-1 ring-white/70 shadow-panel lg:grid-cols-[1.08fr_0.92fr]">
        <section className="relative overflow-hidden px-7 py-8 md:px-10 md:py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(217,230,235,0.55),transparent_35%)]" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <Logo />
              <div className="mt-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs tracking-[0.18em] text-slate-500 ring-1 ring-white/70">
                  情感支持类桌面端 Demo
                  <ArrowDownRight className="h-4 w-4" />
                </div>
                <h1 className="mt-6 text-4xl font-semibold leading-[1.25] text-ink md:text-5xl">
                  让文本成为陪伴主线，
                  <br />
                  让国画在合适的时候轻轻出现。
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                  这是一个偏安静、留白充足、低压迫感的前端体验演示：先登录，再进入左右分栏聊天页；右侧持续对话，左侧固定展示当前阶段生成出的国画。
                </p>
              </div>
            </div>

            <div className="mt-0 grid gap-4 md:grid-cols-3">
              <div className="rounded-[28px] bg-white/70 p-6 shadow-soft">
                <HeartHandshake className="h-6 w-6 text-slate-500" />
                <div className="mt-4 text-lg font-medium text-ink">温和对话</div>
                <p className="mt-2 text-sm leading-7 text-slate-500">系统始终以文本作为主输出，保持陪伴式、不过度打扰的交流节奏。</p>
              </div>
              <div className="rounded-[28px] bg-white/70 p-6 shadow-soft">
                <ImageIcon className="h-6 w-6 text-slate-500" />
                <div className="mt-4 text-lg font-medium text-ink">国画异步更新</div>
                <p className="mt-2 text-sm leading-7 text-slate-500">是否出图由后端决定，文本与图片可以不同步，前端会柔和处理加载和切换。</p>
              </div>
              <div className="rounded-[28px] bg-white/70 p-6 shadow-soft">
                <Music4 className="h-6 w-6 text-slate-500" />
                <div className="mt-4 text-lg font-medium text-ink">音乐位预留</div>
                <p className="mt-2 text-sm leading-7 text-slate-500">当前先保留轻量占位，后续可直接扩展为背景音乐与情境音接口。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-8 md:px-8 md:py-10">
          <div className="w-full max-w-lg">
            <LoginForm />
          </div>
        </section>
      </div>
    </main>
  );
}