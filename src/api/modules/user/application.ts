import request from '@/api/modules/setting/request'
import axios from 'axios'
import { message } from 'antd'

const BACKEND_BASE_URL = '/renren-fast'
const BACKEND_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJzdWIiOiI1IiwiaWF0IjoxNzc3MDgxNTAzLCJleHAiOjE3Nzc2ODYzMDN9.Kxcn23D3cjM4Ix9eX01SxmXlAyoVp3RURnwJFmB9mQmIkZ59ee4X9p0Gjj8xVgXYVp7HNZYfYKaUh3kvyNN9XQ'

const backendRequest = async <T = unknown>(config: import('axios').AxiosRequestConfig): Promise<T> => {
  try {
    const res = await axios.request({
      ...config,
      baseURL: BACKEND_BASE_URL,
      headers: {
        token: BACKEND_TOKEN,
        ...config.headers,
      },
      timeout: 10000,
    })
    const data = res.data
    if (data && (data.code === 0 || data.code === 200)) {
      return data.data as T
    }
    if (data && data.code === 401) {
      message.error('后端认证失败，token可能已过期')
      return Promise.reject(data)
    }
    message.error(data?.msg || '后端接口返回错误')
    return Promise.reject(data)
  } catch (error: any) {
    if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
      message.error('无法连接后端服务器，请确认后端已启动（http://localhost:8080）')
    } else if (error.code === 'ECONNABORTED') {
      message.error('后端请求超时')
    } else if (error.response) {
      message.error(`后端返回错误：${error.response.status}`)
    }
    return Promise.reject(error)
  }
}

export const submitApplication = (data: any) =>
  backendRequest({
    url: '/api/application/submit',
    method: 'POST',
    data,
  })

export const getApplicationList = (params?: any) =>
  backendRequest({
    url: '/api/application/list',
    method: 'GET',
    params,
  })
