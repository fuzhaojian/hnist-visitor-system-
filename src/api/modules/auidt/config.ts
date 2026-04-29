import request from '@/api/modules/setting/request';

// ==================== C 系统配置接口 ====================

export interface NoShowConfig {
  enabled: boolean;
  threshold: number; // 爽约次数阈值
  blacklistDays: number; // 加入黑名单天数
}

export interface VisitTimeConfig {
  startTime: string; // 开始时间，如 "08:00"
  endTime: string; // 结束时间，如 "18:00"
  timeSlotDuration: number; // 时段长度（分钟）
  maxVisitorsPerSlot: number; // 每时段最大访客数
  allowWeekend: boolean; // 是否允许周末预约
  allowHoliday: boolean; // 是否允许节假日预约
}

export interface SpecialDate {
  id: string;
  date: string;
  type: 'holiday' | 'workday';
  name: string;
  description?: string;
}

export interface AddSpecialDateParams {
  date: string;
  type: 'holiday' | 'workday';
  name: string;
  description?: string;
}

// 10. 爽约配置 - 获取
export const getNoShowConfig = async (): Promise<NoShowConfig> => {
  const response = await request.get('/renren-fast/admin/config/no-show');
  return response.data;
};

// 10. 爽约配置 - 更新
export const updateNoShowConfig = async (params: NoShowConfig): Promise<void> => {
  await request.put('/renren-fast/admin/config/no-show', params);
};

// 11. 时间配置 - 获取
export const getVisitTimeConfig = async (): Promise<VisitTimeConfig> => {
  const response = await request.get('/renren-fast/admin/config/visit-time');
  return response.data;
};

// 11. 时间配置 - 更新
export const updateVisitTimeConfig = async (params: VisitTimeConfig): Promise<void> => {
  await request.put('/renren-fast/admin/config/visit-time', params);
};

// 12. 特殊日期 - 添加
export const addSpecialDate = async (params: AddSpecialDateParams): Promise<void> => {
  await request.post('/renren-fast/admin/config/special-date', params);
};

// 12. 特殊日期 - 列表
export const getSpecialDateList = async (params?: {
  year?: string;
  type?: string;
}): Promise<SpecialDate[]> => {
  const response = await request.get('/renren-fast/admin/config/special-date', { params });
  return response.data;
};

// 12. 特殊日期 - 删除
export const deleteSpecialDate = async (id: string): Promise<void> => {
  await request.delete(`/renren-fast/admin/config/special-date/${id}`);
};
