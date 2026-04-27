import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const BASE_URL = "http://127.0.0.1:4523/m1/8117951-7875049-default";

const request: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshSubscribers.push(cb);
};

const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
};

const refreshToken = async (): Promise<string | null> => {
  const refreshTokenValue = localStorage.getItem("refreshToken");
  if (!refreshTokenValue) {
    return null;
  }
  try {
    const res = await axios.post(`${BASE_URL}/api/user/auth/refresh`, {
      refreshToken: refreshTokenValue,
    });
    const { token, refreshToken: newRefreshToken } = res.data.data;
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", newRefreshToken);
    return token;
  } catch (error) {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    window.location.href = "/login";
    return null;
  }
};

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

request.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(request(originalRequest));
          });
        });
      }
      originalRequest._retry = true;
      isRefreshing = true;
      const newToken = await refreshToken();
      isRefreshing = false;
      if (newToken) {
        onRefreshed(newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return request(originalRequest);
      }
      return Promise.reject(error);
    }
    if (error.response) {
      switch (error.response.status) {
        case 403:
          console.error("拒绝访问");
          break;
        case 404:
          console.error("请求地址不存在");
          break;
        case 500:
          console.error("服务器内部错误");
          break;
        default:
          console.error("请求错误：", error.message);
      }
    } else {
      console.error("网络错误，请检查网络连接");
    }
    return Promise.reject(error);
  },
);

export const get = <T = any>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> => {
  return request.get(url, config);
};

export const post = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<T> => {
  return request.post(url, data, config);
};

export const put = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<T> => {
  return request.put(url, data, config);
};

export const del = <T = any>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> => {
  return request.delete(url, config);
};

export default request;
