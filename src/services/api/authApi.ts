type LoginPayload = {
  account: string;
  password: string;
};

type LoginResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    account: string;
    avatar: string;
  };
};

const DEMO_ACCOUNT = 'demo@jingmo.app';
const DEMO_PASSWORD = '123456';

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

    if (useMock) {
      if (
        payload.account.trim() === DEMO_ACCOUNT &&
        payload.password.trim() === DEMO_PASSWORD
      ) {
        return {
          token: 'demo-token',
          user: {
            id: 'user-demo',
            name: 'Demo 用户',
            account: DEMO_ACCOUNT,
            avatar: '静',
          },
        };
      }

      throw new Error('账号或密码错误');
    }

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const response = await fetch(`${apiBaseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('登录失败，请检查后端接口。');
    }

    return (await response.json()) as LoginResponse;
  },
};