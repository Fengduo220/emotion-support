import { LoaderCircle, LockKeyhole, Mail, MoveRight } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEMO_ACCOUNT, DEMO_PASSWORD } from '@/app/constants';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/stores/authStore';

export function LoginForm() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const loginError = useAuthStore((state) => state.loginError);
  const [account, setAccount] = useState(DEMO_ACCOUNT);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      await login(account, password);
      navigate('/chat', { replace: true });
    } catch {
      // 错误已经写入 authStore 的 loginError
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[32px] bg-white/82 p-7 shadow-panel ring-1 ring-white/70 backdrop-blur md:p-8"
    >
      <div className="mb-6">
        <div className="text-xl font-semibold text-ink">登录后开始陪伴式对话</div>
        <p className="mt-3 text-sm leading-7 text-slate-500">
          这是一个演示版本，当前使用 mock 登录与 mock 聊天接口，便于后续直接替换成真实后端。
        </p>
      </div>

      <div className="space-y-4">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm text-slate-600">
            <Mail className="h-4 w-4" />
            账号
          </span>
          <Input
            value={account}
            onChange={(event) => setAccount(event.target.value)}
            placeholder="请输入账号"
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm text-slate-600">
            <LockKeyhole className="h-4 w-4" />
            密码
          </span>
          <Input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="请输入密码"
          />
        </label>
      </div>

      {loginError ? (
        <div className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-500">
          {loginError}
        </div>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="mt-6 w-full gap-2 py-3">
        {isSubmitting ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <MoveRight className="h-4 w-4" />
        )}
        {isSubmitting ? '登录中…' : '登录并进入聊天'}
      </Button>

      <div className="mt-6 grid gap-3 rounded-[24px] bg-shell/85 p-4 text-xs leading-6 text-slate-500">
        <div>
          <span className="font-medium text-ink">演示账号：</span>
          {DEMO_ACCOUNT}
        </div>
        <div>
          <span className="font-medium text-ink">演示密码：</span>
          {DEMO_PASSWORD}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <button
          type="button"
          className="rounded-full px-2 py-1 transition hover:bg-shell hover:text-ink"
        >
          注册入口（占位）
        </button>
        <button
          type="button"
          className="rounded-full px-2 py-1 transition hover:bg-shell hover:text-ink"
        >
          忘记密码（占位）
        </button>
      </div>
    </form>
  );
}