export interface PageParams {
  pageNum?: number
  pageSize?: number
}

export interface PageResult<T> {
  list: T[]
  total: number
}

export interface ApiResponse<T = any> {
  code: number
  data: T
  msg: string
}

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

export interface Platform {
  id: number
  name: string
  code: string
  icon?: string
  description?: string
  path: string
}
