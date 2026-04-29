import request from '@/api/modules/setting/request';

export interface NotificationSettings {
  reminderDays: number;
  visitCount: number;
  blacklistDays: number;
  enableEmail: boolean;
  enableSms: boolean;
}

export interface NoShowConfig {
  enabled: boolean;
  threshold: number;
  blacklistDays: number;
}

export interface VisitTimeConfig {
  startTime: string;
  endTime: string;
  maxDuration: number;
}

export interface SpecialDate {
  id: number;
  date: string;
  type: number; // 1: 禁止入校, 2: 延长开放时间
  description: string;
  startTime?: string;
  endTime?: string;
  createTime: string;
  updateTime: string;
}

export interface SpecialDateParams {
  pageNum?: number;
  pageSize?: number;
  type?: number;
  startDate?: string;
  endDate?: string;
}

export interface SpecialDateListResponse {
  list: SpecialDate[];
  total: number;
}

export interface AddSpecialDateParams {
  date: string;
  type: number;
  description: string;
  startTime?: string;
  endTime?: string;
}

export interface UpdateSpecialDateParams {
  date: string;
  type: number;
  description: string;
  startTime?: string;
  endTime?: string;
}

// 获取通知设置
export const getNotificationSettings = async (): Promise<NotificationSettings> => {
  const response = await request.get('/renren-fast/api/settings/notification');
  return response.data;
};

// 保存通知设置
export const saveNotificationSettings = async (data: NotificationSettings): Promise<void> => {
  await request.post('/renren-fast/api/settings/notification', data);
};

// 查询爽约配置
export const getNoShowConfig = async (): Promise<NoShowConfig> => {
  const response = await request.get('/renren-fast/admin/config/no-show');
  return response;
};

// 修改爽约配置
export const updateNoShowConfig = async (data: NoShowConfig): Promise<void> => {
  await request.put('/renren-fast/admin/config/no-show', data);
};

// 修改时间配置
export const updateVisitTimeConfig = async (data: VisitTimeConfig): Promise<void> => {
  await request.put('/renren-fast/admin/config/visit-time', data);
};

// 特殊日期分页列表查询
export const getSpecialDateList = async (params: SpecialDateParams): Promise<SpecialDateListResponse> => {
  const response = await request.get('/renren-fast/admin/config/special-date/list', { params });
  return response;
};

// 特殊日期 - 新增
export const addSpecialDate = async (data: AddSpecialDateParams): Promise<void> => {
  await request.post('/renren-fast/admin/config/special-date/add', data);
};

// 特殊日期 - 修改
export const updateSpecialDate = async (id: number, data: UpdateSpecialDateParams): Promise<void> => {
  await request.put(`/renren-fast/admin/config/special-date/update/${id}`, data);
};

// 特殊日期 - 删除
export const deleteSpecialDate = async (id: number): Promise<void> => {
  await request.delete(`/renren-fast/admin/config/special-date/delete/${id}`);
};
