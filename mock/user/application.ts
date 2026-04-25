import type { MockMethod } from 'vite-plugin-mock'

const applicationStore: any[] = []

export default [
  {
    url: '/api/application/submit',
    method: 'post',
    response: ({ body }: { body: any }) => {
      const application = {
        id: Date.now().toString(),
        ...body,
        status: 'pending',
        createdAt: new Date().toISOString(),
      }

      applicationStore.push(application)

      return {
        code: 200,
        msg: '申请提交成功',
        data: application,
      }
    },
  },
  {
    url: '/api/application/list',
    method: 'get',
    response: () => {
      return {
        code: 200,
        msg: '获取成功',
        data: {
          list: applicationStore,
          total: applicationStore.length,
        },
      }
    },
  },
] as MockMethod[]
