import request from '@/api/modules/setting/request';

// ==================== C 认证相关接口 ====================

export interface LoginParams {
  username: string;
  password: string;
  captcha?: string;
  captchaKey?: string;
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface RefreshTokenParams {
  refreshToken: string;
}

export interface VerifyTokenResult {
  valid: boolean;
  userId?: string;
  username?: string;
  roles?: string[];
  exp?: number;
}

// 1. 统一登录
export const authLogin = async (params: LoginParams): Promise<LoginResult> => {
  const response = await request.post('/renren-fast/sys/login', params);
  console.log('登录接口完整响应:', response);
  return response; // 直接返回，因为 request.ts 已经处理了响应
};

// 2. 退出登录
export const authLogout = async (): Promise<void> => {
  await request.post('/renren-fast/sys/logout');
};

// 3. 刷新token
export const refreshToken = async (params: RefreshTokenParams): Promise<LoginResult> => {
  const response = await request.post('/renren-fast/sys/refresh', params);
  return response.data;
};

// 4. Token验证
export const verifyToken = async (token: string): Promise<VerifyTokenResult> => {
  const response = await request.get('/renren-fast/sys/verify', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
