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