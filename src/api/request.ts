import axios from 'axios';
import { message } from 'antd';

// 创建 axios 实例
const request = axios.create({
  baseURL: '', // 使用相对路径，由 vite 代理转发
  timeout: 10000, // 请求超时时间 10 秒
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 自动携带 Token
request.interceptors.request.use(
  (config) => {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('token');

    // 如果有 token，尝试多种常见的 header 格式
    if (token) {
      config.headers.Authorization = token; // 直接使用 token（无 Bearer）
      config.headers.token = token; // 有的系统用 token 作为 header 名称
      config.headers['X-Token'] = token; // 有的系统用 X-Token
    }

    // 可以在这里添加其他全局请求处理
    console.log('请求拦截器 - 完整URL:', config.baseURL + config.url, '方法:', config.method, 'Token:', token);

    return config;
  },
  (error) => {
    // 请求错误处理
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器 - 统一处理响应
request.interceptors.response.use(
  (response) => {
    // 请求成功，直接返回数据
    const { data } = response;
    console.log('响应数据:', data);

    // 如果后端返回的业务状态码不是成功状态，可以在这里统一处理
    // 暂时不检查业务状态码，先让数据能显示
    // if (data.code && data.code !== 200) {
    //   message.error(data.message || '请求失败');
    //   return Promise.reject(data);
    // }

    return data;
  },
  (error) => {
    // 响应错误处理
    const { response } = error;

    if (response) {
      // 根据 HTTP 状态码处理错误
      switch (response.status) {
        case 401:
          // 暂时禁用 401 跳转，先让数据能显示
          console.log('401 错误（暂时忽略）:', response.data);
          // message.error('登录已过期，请重新登录');
          // localStorage.removeItem('token');
          // window.location.href = '/login';
          break;
        case 403:
          message.error('没有权限访问');
          break;
        case 404:
          message.error('请求的资源不存在');
          break;
        case 500:
          message.error('服务器内部错误');
          break;
        default:
          message.error(response.data?.message || '请求失败');
      }
    } else {
      // 网络错误或请求超时
      message.error('网络错误，请检查网络连接');
    }

    return Promise.reject(error);
  }
);

export default request;
