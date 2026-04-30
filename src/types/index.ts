<<<<<<< HEAD
=======
// 分页参数
>>>>>>> fuzhaojian
export interface PageParams {
  pageNum?: number
  pageSize?: number
}

<<<<<<< HEAD
=======
// 分页结果
>>>>>>> fuzhaojian
export interface PageResult<T> {
  list: T[]
  total: number
}

<<<<<<< HEAD
=======
// API 响应结构
>>>>>>> fuzhaojian
export interface ApiResponse<T = any> {
  code: number
  data: T
  msg: string
}

<<<<<<< HEAD
=======
// 用户类型
>>>>>>> fuzhaojian
export interface User {
  id: number
  username: string
  nickname?: string
  avatar?: string
  phone?: string
  email?: string
  roles?: string[]
  userType?: string
  tenantId?: number
  createdAt?: string
  updatedAt?: string
}

<<<<<<< HEAD
=======
// 平台类型
>>>>>>> fuzhaojian
export interface Platform {
  id: number
  name: string
  code: string
  icon?: string
  description?: string
  path: string
}
<<<<<<< HEAD
=======

// 商户类型
export interface Tenant {
  id: number
  name: string
  code?: string
  status: number
  contact?: string
  phone?: string
  email?: string
  address?: string
  createdAt?: string
  updatedAt?: string
}

// 平台域类型
export * from './platform/auth'
export * from './platform/system'
export * from './platform/tenant'
export * from './platform/message'
export * from './platform/dictionary'

// 租户域类型
export * from './tenant/order'
export * from './tenant/product'
export * from './tenant/setting'
export * from './tenant/dashboard'
export * from './tenant/auth'
>>>>>>> fuzhaojian
