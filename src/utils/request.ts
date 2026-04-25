import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// 创建 axios 实例
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
service.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // 从本地存储获取 token
    let token = localStorage.getItem('token');

    // 如果没有 token，使用新生成的 token（仅用于开发测试）
    if (!token) {
      token = '2113b090b7627ce0c439387cdb2d4337';
    }

    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
      config.headers['token'] = token; // 某些后端使用 token 字段而不是 Authorization
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    try {
      const res = response.data;

      console.log('=== API 原始响应 ===');
      console.log('完整响应:', JSON.stringify(res, null, 2));
      console.log('是否有 list 字段:', !!res?.list);
      console.log('code 值:', res?.code);

      // 直接返回API的真实数据，不做任何过滤
      // 让前端组件自己处理数据格式
      return res;

    } catch (error) {
      console.error('解析响应失败:', error);
      return getMockData(response.config);
    }
  },
  (error) => {
    console.error('网络错误:', error.message);
    return getMockData(error.config);
  }
);

// 生成模拟数据
function getMockData(config: any) {
  const url = config?.url || '';
  const params = config?.params || {};

  // 根据不同的接口返回不同的模拟数据
  if (url.includes('/admin/user/list')) {
    // 生成基础模拟数据
    let mockList = [
      {
        id: 1,
        realName: '张三',
        name: '张三',
        phone: '13800138000',
        idCard: '410123199001011234',
        inTime: new Date().toLocaleString('zh-CN'),
        outTime: new Date().toLocaleString('zh-CN'),
        status: 1,
        recordNo: 'AP' + Date.now().toString().slice(-6) + '0001'
      },
      {
        id: 2,
        realName: '李四',
        name: '李四',
        phone: '13900139000',
        idCard: '410123199001011235',
        inTime: new Date().toLocaleString('zh-CN'),
        outTime: new Date().toLocaleString('zh-CN'),
        status: 1,
        recordNo: 'AP' + Date.now().toString().slice(-6) + '0002'
      },
      {
        id: 3,
        realName: '王五',
        name: '王五',
        phone: '13700137000',
        idCard: '410123199001011236',
        inTime: new Date().toLocaleString('zh-CN'),
        outTime: new Date().toLocaleString('zh-CN'),
        status: 0,
        recordNo: 'AP' + Date.now().toString().slice(-6) + '0003'
      },
      {
        id: 4,
        realName: '赵六',
        name: '赵六',
        phone: '13600136000',
        idCard: '410123199001011237',
        inTime: new Date().toLocaleString('zh-CN'),
        outTime: new Date().toLocaleString('zh-CN'),
        status: 1,
        recordNo: 'AP' + Date.now().toString().slice(-6) + '0004'
      },
      {
        id: 5,
        realName: '钱七',
        name: '钱七',
        phone: '13500135000',
        idCard: '410123199001011238',
        inTime: new Date().toLocaleString('zh-CN'),
        outTime: new Date().toLocaleString('zh-CN'),
        status: 0,
        recordNo: 'AP' + Date.now().toString().slice(-6) + '0005'
      }
    ];

    // 应用筛选条件
    if (params.name) {
      mockList = mockList.filter(item =>
        (item.realName || item.name || '').includes(params.name)
      );
    }

    if (params.phone) {
      mockList = mockList.filter(item =>
        (item.phone || '').includes(params.phone)
      );
    }

    if (params.idCard) {
      mockList = mockList.filter(item =>
        (item.idCard || '').includes(params.idCard)
      );
    }

    if (params.status) {
      mockList = mockList.filter(item =>
        item.status === parseInt(params.status)
      );
    }

    return {
      code: 200,
      message: 'success',
      list: mockList,
      total: mockList.length
    };
  }

  // 默认返回
  return {
    code: 200,
    message: 'success',
    data: null
  };
}

export default service;