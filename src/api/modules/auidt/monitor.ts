import request from '@/api/modules/setting/request';

// ==================== C 监控统计接口 ====================

export interface TodayOverview {
  totalAppointments: number; // 今日预约总数
  checkedIn: number; // 已签到人数
  notCheckedIn: number; // 未签到人数
  noShow: number; // 爽约人数
  currentInCampus: number; // 当前在校人数
  departmentStats: Array<{
    department: string;
    count: number;
  }>;
  hourlyStats: Array<{
    hour: string;
    count: number;
  }>;
}

// 13. 今日概览
export const getTodayOverview = async (): Promise<TodayOverview> => {
  const response = await request.get('/renren-fast/admin/monitor/today-overview');
  return response.data;
};
