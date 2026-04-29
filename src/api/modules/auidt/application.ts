import request from '@/api/modules/setting/request';

// ==================== A 用户端 - 申请管理接口 ====================

export interface SubmitApplicationParams {
  visitorName: string;
  visitorPhone: string;
  idCard: string;
  visitDate: string;
  visitTime: string;
  department: string;
  reason: string;
  accompanyCount?: number;
  remark?: string;
}

export interface ApplicationItem {
  id: string;
  visitorName: string;
  visitorPhone: string;
  visitDate: string;
  visitTime: string;
  department: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  createTime: string;
  approveTime?: string;
  rejectReason?: string;
}

export interface ApplicationDetail extends ApplicationItem {
  idCard: string;
  accompanyCount: number;
  remark: string;
  approverName?: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  status: 'success' | 'processing' | 'error' | 'default';
}

// 8. 提交申请
export const submitApplication = async (params: SubmitApplicationParams): Promise<void> => {
  await request.post('/renren-fast/api/application/submit', params);
};

// 9. 申请列表
export const getApplicationList = async (params?: {
  status?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ list: ApplicationItem[]; total: number }> => {
  const response = await request.get('/renren-fast/api/application/list', { params });
  return response.data;
};

// 10. 申请详情
export const getApplicationDetail = async (id: string): Promise<ApplicationDetail> => {
  const response = await request.get(`/renren-fast/api/application/detail/${id}`);
  return response.data;
};

// 11. 进度时间轴
export const getApplicationTimeline = async (id: string): Promise<TimelineEvent[]> => {
  const response = await request.get(`/renren-fast/api/application/timeline/${id}`);
  return response.data;
};

// 12. 取消申请
export const cancelApplication = async (id: string): Promise<void> => {
  await request.put(`/renren-fast/api/application/cancel/${id}`);
};
