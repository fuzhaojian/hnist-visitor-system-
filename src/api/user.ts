import request from '@/utils/request';

export interface UserInfo {
  id: number;
  username: string;
  nickname?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  role?: string;
  createTime?: string;
  updateTime?: string;
}

export const getUserInfo = () => {
  return request({
    url: '/admin/user/info/',
    method: 'GET',
  });
};

export const login = (data: { username: string; password: string }) => {
  return request({
    url: '/admin/user/login/',
    method: 'POST',
    data,
  });
};

export const logout = () => {
  return request({
    url: '/admin/user/logout/',
    method: 'POST',
  });
};

export interface UserListParams {
  page?: number;
  pageSize?: number;
  username?: string;
  nickname?: string;
  phone?: string;
  status?: number;
}

export interface UserListResult {
  list: UserInfo[];
  total: number;
}

export const getUserList = (params: UserListParams): Promise<UserListResult> => {
  return request({
    url: '/admin/user/list',
    method: 'GET',
    params,
  });
};

export const saveUser = (data: any) => {
  return request({
    url: '/admin/user/save',
    method: 'POST',
    data,
  });
};

export const updateUser = (id: number, data: any) => {
  return request({
    url: '/admin/user/update',
    method: 'PUT',
    data: {
      id,
      ...data,
    },
  });
};

export const deleteUser = (id: number) => {
  return request({
    url: '/admin/user/delete',
    method: 'DELETE',
    params: {
      id,
    },
  });
};

export const updateUserStatus = (id: number, status: number) => {
  return request({
    url: '/admin/user/status',
    method: 'GET',
    params: {
      id,
      status,
    },
  });
};

// 扩展用户接口
export interface UserExtInfo extends UserInfo {
  idCard?: string;
  college?: string;
  department?: string;
  className?: string;
  class?: string;
  purpose?: string;
  reason?: string;
  inTime?: string;
  startTime?: string;
  outTime?: string;
  endTime?: string;
  statusText?: string;
  auditor?: string;
  approver?: string;
  recordNo?: string;
}

export interface UserExtUpdateParams {
  name?: string;
  phone?: string;
  idCard?: string;
  college?: string;
  className?: string;
  purpose?: string;
  inTime?: string;
  outTime?: string;
  status?: number;
}

export interface UserExtListParams extends UserListParams {
  idCard?: string;
}

export interface UserExtListResult {
  list: UserExtInfo[];
  total: number;
}

export const getUserExtList = (params: UserExtListParams): Promise<UserExtListResult> => {
  return request({
    url: '/admin/user/list',
    method: 'GET',
    params,
  });
};

export const getUserExtDetail = (id: number) => {
  return request({
    url: `/admin/user/detail/${id}`,
    method: 'GET',
  });
};

export const updateUserExt = (id: number, data: UserExtUpdateParams) => {
  return request({
    url: `/admin/user/update`,
    method: 'PUT',
    data: {
      id,
      ...data,
    },
  });
};

export const deleteUserExt = (id: number) => {
  return request({
    url: `/admin/user/delete`,
    method: 'DELETE',
    params: {
      id,
    },
  });
};