import request from '@/api/request';

// ==================== A 用户端 - 记录接口 ====================

export interface VisitRecord {
  id: string;
  applicationId: string;
  visitorName: string;
  visitorPhone: string;
  visitDate: string;
  visitTime: string;
  department: string;
  reason: string;
  status: 'completed' | 'no-show' | 'cancelled';
  entryTime?: string;
  exitTime?: string;
  createTime: string;
}

// 13. 我的记录
export const getMyRecords = async (params?: {
  page?: number;
  pageSize?: number;
}): Promise<{ list: VisitRecord[]; total: number }> => {
  const response = await request.get('/renren-fast/api/record/my', { params });
  return response.data;
};

// ==================== B 管理端 - 记录管理接口 ====================

export interface RecordSearchParams {
  keyword?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  department?: string;
  page?: number;
  pageSize?: number;
}

// 12. 记录列表
export const getAdminRecordList = async (params?: RecordSearchParams): Promise<{ list: VisitRecord[]; total: number }> => {
  const response = await request.get('/renren-fast/admin/record/list', { params });
  return response.data;
};

// 13. 记录详情
export const getAdminRecordDetail = async (id: string): Promise<VisitRecord> => {
  const response = await request.get(`/renren-fast/admin/record/detail/${id}`);
  return response.data;
};

// 14. 条件搜索
export const searchRecords = async (params: RecordSearchParams): Promise<{ list: VisitRecord[]; total: number }> => {
  const response = await request.get('/renren-fast/admin/record/search', { params });
  return response.data;
};

// ==================== 入校登记系统接口 ====================

export interface UserQueryParams {
  name?: string;
  phone?: string;
  recordNo?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  department?: string;
  page?: number;
  pageSize?: number;
}

export interface UserItem {
  id: number;
  name: string;
  recordNo: string;
  phone: string;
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
    url: '/admin/application/list',
    method: 'GET',
    params,
  });
};

export const deleteUserRecord = (id: number) => {
  return request({
    url: `/admin/application/delete/${id}`,
    method: 'DELETE',
  });
};

// ==================== A/C 导出接口 ====================

// 14. 访客导出 (A)
export const exportVisitors = async (params?: { startDate?: string; endDate?: string }): Promise<Blob> => {
  const response = await request.get('/renren-fast/admin/visitor/export', {
    params,
    responseType: 'blob',
  });
  return response.data;
};

// 14. 记录导出 (C)
export const exportRecords = async (params?: { startDate?: string; endDate?: string }): Promise<Blob> => {
  const response = await request.get('/renren-fast/admin/record/export', {
    params,
    responseType: 'blob',
  });
  return response.data;
};
