import request from '@/utils/request';

export interface UserQueryParams {
  name?: string;
  phone?: string;
  idCard?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
  page?: number;
  pageSize?: number;
}

export interface UserItem {
  id: number;
  name: string;
  recordNo: string;
  phone: string;
  idCard?: string;
  inTime: string;
  outTime: string;
  status: string | number;
  statusText?: string;
  college?: string;
  className?: string;
  purpose?: string;
  auditor?: string;
  detail?: {
    college?: string;
    className?: string;
    purpose?: string;
    auditor?: string;
  };
}

export const getUserRecordList = (params: UserQueryParams) => {
  return request({
    url: '/admin/user/list',
    method: 'GET',
    params,
  });
};

export const deleteUserRecord = (id: number) => {
  return request({
    url: `/admin/user/delete`,
    method: 'DELETE',
    params: {
      id,
    },
  });
};

export const updateUserRecord = (id: number, data: any) => {
  return request({
    url: `/admin/user/update`,
    method: 'PUT',
    data: {
      id,
      ...data,
    },
  });
};

export const exportUserRecord = (params: UserQueryParams) => {
  return request({
    url: '/admin/user/export/',
    method: 'GET',
    params,
    responseType: 'blob',
  });
};