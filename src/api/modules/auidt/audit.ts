import request from '@/api/modules/setting/request';

export interface VisitorRecord {
  id: number;
  realName: string;
  phone: string;
  idCard: string;
  reason: string;
  appointmentTime: string;
  status: number;
  rejectReason: string | null;
  entryCode: string | null;
  qrCodePath: string | null;
  approverId: number | null;
  approveTime: string | null;
  createUserId: number;
  createTime: string;
  updateTime: string;
  remark: string;
}

export interface AuditParams {
  realName?: string;
  phone?: string;
  pageNum?: number;
  pageSize?: number;
}

export interface AuditListResponse {
  list: VisitorRecord[];
  total: number;
}

// 获取入校审核列表
export const getAuditList = async (params: AuditParams): Promise<AuditListResponse> => {
  console.log('正在请求:', '/renren-fast/admin/application/list');
  const response = await request.get('/renren-fast/admin/application/list', { params });
  console.log('getAuditList 完整响应:', response);
  return response;
};

// 审核通过
export const approveAudit = async (id: number): Promise<void> => {
  console.log('调用审批通过接口，ID:', id);
  const response = await request.get(`/renren-fast/admin/application/approve/${id}`);
  console.log('审批通过接口响应:', response);
};

// 审核拒绝
export const rejectAudit = async (id: number, reason?: string): Promise<void> => {
  await request.put(`/renren-fast/admin/application/reject/${id}`, { reason });
};

// 获取审核详情
export const getAuditDetail = async (id: number): Promise<VisitorRecord> => {
  const response = await request.get(`/renren-fast/admin/application/detail/${id}`);
  console.log('getAuditDetail 完整响应:', response);
  return response;
};

// 批量审批通过
export const batchApproveAudit = async (ids: number[], remark?: string): Promise<void> => {
  await request.put('/renren-fast/admin/application/batch-approve', null, {
    params: { ids: JSON.stringify(ids), remark }
  });
};

// 批量删除入校申请
export const batchDeleteAudit = async (ids: number[]): Promise<void> => {
  await request.delete('/renren-fast/admin/application/batch-delete', {
    params: { ids: JSON.stringify(ids) }
  });
};

// 待审批申请数量统计
export const getPendingCount = async (): Promise<number> => {
  const response = await request.get('/renren-fast/admin/application/pending/count');
  return response;
};

// 待审批申请列表
export const getPendingList = async (params: AuditParams): Promise<AuditListResponse> => {
  const response = await request.get('/renren-fast/admin/application/pending/list', { params });
  return response;
};

// 批量审批拒绝
export const batchRejectAudit = async (ids: number[], reason?: string): Promise<void> => {
  await request.put('/renren-fast/admin/application/batch-reject', null, {
    params: { ids: JSON.stringify(ids), reason }
  });
};
