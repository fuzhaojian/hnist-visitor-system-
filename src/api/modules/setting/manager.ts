import request from '@/api/modules/setting/request';

// ==================== C 管理员管理接口 ====================

export interface Manager {
  id: string;
  username: string;
  name: string;
  phone: string;
  email: string;
  role: string;
  status: 'enabled' | 'disabled';
  lastLoginTime?: string;
  createTime: string;
}

export interface AddManagerParams {
  username: string;
  password: string;
  name: string;
  phone: string;
  email?: string;
  role: string;
}

export interface UpdateManagerParams {
  name?: string;
  phone?: string;
  email?: string;
  role?: string;
}

// 5. 管理员列表
export const getManagerList = async (params?: {
  keyword?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ list: Manager[]; total: number }> => {
  const response = await request.get('/renren-fast/admin/manager/list', { params });
  return response.data;
};

// 6. 添加管理员
export const addManager = async (params: AddManagerParams): Promise<void> => {
  await request.post('/renren-fast/admin/manager/add', params);
};

// 7. 修改管理员
export const updateManager = async (id: string, params: UpdateManagerParams): Promise<void> => {
  await request.put(`/renren-fast/admin/manager/update/${id}`, params);
};

// 8. 删除管理员
export const deleteManager = async (id: string): Promise<void> => {
  await request.delete(`/renren-fast/admin/manager/delete/${id}`);
};

// 9. 启用/禁用管理员
export const toggleManagerStatus = async (id: string, status: 'enabled' | 'disabled'): Promise<void> => {
  await request.put(`/renren-fast/admin/manager/status/${id}`, { status });
};
