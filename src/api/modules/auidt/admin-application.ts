import request from '@/api/modules/setting/request';
import type { ApplicationItem, ApplicationDetail, TimelineEvent } from './application';

// ==================== B 管理端 - 申请管理接口 ====================

export interface AdminApplicationSearchParams {
  keyword?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  department?: string;
  page?: number;
  pageSize?: number;
}

export interface ApproveParams {
  remark?: string;
  notifyVisitor?: boolean;
}

export interface RejectParams {
  reason: string;
  notifyVisitor?: boolean;
}

export interface BatchApproveParams {
  ids: string[];
  remark?: string;
}

// 7. 申请列表
export const getAdminApplicationList = async (params?: AdminApplicationSearchParams): Promise<{ list: ApplicationItem[]; total: number }> => {
  const response = await request.get('/renren-fast/admin/application/list', { params });
  return response.data;
};

// 8. 申请详情
export const getAdminApplicationDetail = async (id: string): Promise<ApplicationDetail> => {
  const response = await request.get(`/renren-fast/admin/application/detail/${id}`);
  return response.data;
};

// 9. 审批通过
export const approveApplication = async (id: string, params?: ApproveParams): Promise<void> => {
  await request.put(`/renren-fast/admin/application/approve/${id}`, params);
};

// 10. 审批拒绝
export const rejectApplication = async (id: string, params: RejectParams): Promise<void> => {
  await request.put(`/renren-fast/admin/application/reject/${id}`, params);
};

// 11. 批量审批
export const batchApproveApplications = async (params: BatchApproveParams): Promise<void> => {
  await request.put('/renren-fast/admin/application/batch-approve', params);
};
