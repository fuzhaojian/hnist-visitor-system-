import request from "../../../api/request";

interface LoginParams {
  username: string;
  password: string;
  uuid: string;
  captcha: string;
}

interface RegisterParams {
  username: string;
  password: string;
  confirmPassword: string;
  phone: string;
  email: string;
  gender: number;
  uuid: string;
  captcha: string;
}

interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

interface LoginResponse {
  code: number;
  msg: string;
  userId: number;
  username: string;
  token: string;
  userType: string;
}

interface TokenData {
  valid: boolean;
  userId: number;
  username: string;
  exp: number;
}

interface RefreshTokenData {
  token: string;
  refreshToken: string;
}

interface CaptchaData {
  code: number;
  msg: string;
  uuid: string;
  captchaImage: string;
}

export const loginApi = (data: LoginParams): Promise<LoginResponse> => {
  return request({ url: "/api/user/login", method: "POST", data });
};

export const registerApi = (data: RegisterParams): Promise<ApiResponse> => {
  return request({ url: "/api/user/register", method: "POST", data });
};

export const verifyTokenApi = (): Promise<ApiResponse<TokenData>> => {
  return request({ url: "/api/user/auth/verify", method: "GET" });
};

export const refreshTokenApi = (
  refreshToken: string,
): Promise<ApiResponse<RefreshTokenData>> => {
  return request({ url: "/api/user/auth/refresh", method: "POST", data: { refreshToken } });
};

export const getCaptchaApi = (): Promise<CaptchaData> => {
  return request({ url: "/api/captcha", method: "GET" });
};
