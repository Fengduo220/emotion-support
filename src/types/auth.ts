export interface User {
  id: string;
  name: string;
  account: string;
  avatar: string;
}

export interface LoginPayload {
  account: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}
