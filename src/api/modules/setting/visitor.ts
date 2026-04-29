import request from '@/api/modules/setting/request';

// ==================== B 管理端 - 访客管理接口 ====================

export interface Visitor {
  id: string;
  name: string;
  phone: string;
  idCard: string;
  visitCount: number;
  lastVisitDate?: string;
  status: 'normal' | 'blacklist';
  createTime: string;
}

export interface VisitorDetail extends Visitor {
  visitHistory: Array<{
    id: string;
    visitDate: string;
    department: string;
    reason: string;
    status: string;
  }>;
}

export interface UpdateVisitorParams {
  name?: string;
  phone?: string;
  status?: 'normal' | 'blacklist';
}

export interface BlacklistParams {
  reason: string;
  days?: number;
}

export interface PromoteCheckResult {
  canPromote: boolean;
  currentLevel: number;
  requiredVisits: number;
  actualVisits: number;
  message: string;
}

// 5. 访客列表
export const getVisitorList = async (params?: {
  keyword?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ list: Visitor[]; total: number }> => {
  const response = await request.get('/renren-fast/admin/visitor/list', { params });
  return response.data;
};

// 2. 访客详情
export const getVisitorDetail = async (id: string): Promise<VisitorDetail> => {
  const response = await request.get(`/renren-fast/admin/visitor/detail/${id}`);
  return response.data;
};

// 3. 修改访客
export const updateVisitor = async (id: string, params: UpdateVisitorParams): Promise<void> => {
  await request.put(`/renren-fast/admin/visitor/update/${id}`, params);
};

// 4. 删除访客
export const deleteVisitor = async (id: string): Promise<void> => {
  await request.delete(`/renren-fast/admin/visitor/delete/${id}`);
};

// 5. 加入/移出黑名单
export const toggleBlacklist = async (id: string, params: BlacklistParams): Promise<void> => {
  await request.put(`/renren-fast/admin/visitor/blacklist`, { id, ...params });
};

// 6. 提升检查
export const checkPromote = async (id: string): Promise<PromoteCheckResult> => {
  const response = await request.get(`/renren-fast/admin/visitor/promote-check`, { params: { id } });
  return response.data;
};
