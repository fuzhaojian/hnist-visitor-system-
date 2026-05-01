import { get, del } from "@/utils/request";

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

export interface UserItem {
  id: string;
  realName: string;
  phone: string;
  department: string;
  reason: string;
  appointmentTime: string;
  status: number;
  createTime: string;
  idCard?: string;
  remark?: string;
  recordNo?: string;
  inTime?: string;
  outTime?: string;
  statusText?: string;
  college?: string;
  className?: string;
  purpose?: string;
  auditor?: string;
}

export interface UserQueryParams {
  page?: number;
  pageSize?: number;
  realName?: string;
  phone?: string;
  department?: string;
  status?: number;
  startDate?: string;
  endDate?: string;
}

export interface RecordSearchParams {
  keyword?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  department?: string;
  page?: number;
  pageSize?: number;
}

export const getMyRecords = async (params?: {
  page?: number;
  pageSize?: number;
}): Promise<{ list: VisitRecord[]; total: number }> => {
  const res: any = await get('/renren-fast/api/record/my', { params });
  return res.data || res.page || res;
};

export const getUserRecordList = async (params?: UserQueryParams) => {
  const res: any = await get('/renren-fast/admin/record/user-list', { params });
  return res.data || res.page || res;
};

export const getAdminRecordList = async (params?: RecordSearchParams): Promise<{ list: VisitRecord[]; total: number }> => {
  const res: any = await get('/renren-fast/admin/record/list', { params });
  return res.data || res.page || res;
};

export const getAdminRecordDetail = async (id: string): Promise<VisitRecord> => {
  const res: any = await get(`/renren-fast/admin/record/detail/${id}`);
  return res.data || res;
};

export const searchRecords = async (params: RecordSearchParams): Promise<{ list: VisitRecord[]; total: number }> => {
  const res: any = await get('/renren-fast/admin/record/search', { params });
  return res.data || res.page || res;
};

export const deleteUserRecord = async (id: string): Promise<void> => {
  await del(`/renren-fast/admin/record/${id}`);
};

export const exportVisitors = async (params?: { startDate?: string; endDate?: string }): Promise<Blob> => {
  const res: any = await get('/renren-fast/admin/visitor/export', {
    params,
    responseType: 'blob',
  });
  return res;
};

export const exportRecords = async (params?: { startDate?: string; endDate?: string }): Promise<Blob> => {
  const res: any = await get('/renren-fast/admin/record/export', {
    params,
    responseType: 'blob',
  });
  return res;
};
