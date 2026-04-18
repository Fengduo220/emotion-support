import { DEMO_ACCOUNT, DEMO_PASSWORD } from '@/app/constants';
import type { LoginPayload, LoginResponse } from '@/types/auth';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function mockLogin(payload: LoginPayload): Promise<LoginResponse> {
  await sleep(850);

  const account = payload.account.trim();
  const password = payload.password.trim();

  if (!account || !password) {
    throw new Error('请输入账号和密码。');
  }

  if (account !== DEMO_ACCOUNT || password !== DEMO_PASSWORD) {
    throw new Error('账号或密码不正确。请使用 README 中提供的演示账号。');
  }

  return {
    token: 'demo-token-jingmo',
    user: {
      id: 'user-demo',
      name: 'Demo 用户',
      account: DEMO_ACCOUNT,
      avatar: '静',
    },
  };
}
