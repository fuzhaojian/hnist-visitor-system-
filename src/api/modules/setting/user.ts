import request from '@/api/modules/setting/request';

// ==================== A 用户端接口 ====================

export interface RegisterParams {
  username: string;
  password: string;
  phone: string;
  email?: string;
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface UserInfo {
  id: string;
  username: string;
  phone: string;
  email: string;
  avatar?: string;
  createTime: string;
}

export interface UpdateUserParams {
  phone?: string;
  email?: string;
  avatar?: string;
}

export interface UpdatePasswordParams {
  oldPassword: string;
  newPassword: string;
}

export interface DashboardData {
  totalVisits: number;
  pendingApplications: number;
  approvedApplications: number;
  todayVisits: number;
  recentRecords: Array<{
    id: string;
    visitDate: string;
    status: string;
  }>;
}

export interface CalendarEvent {
  date: string;
  count: number;
  events: Array<{
    id: string;
    title: string;
    time: string;
    status: string;
  }>;
}

// 1. 注册
export const register = async (params: RegisterParams): Promise<void> => {
  await request.post('/renren-fast/api/user/register', params);
};

// 2. 登录
export const login = async (params: LoginParams): Promise<{ token: string; user: UserInfo }> => {
  const response = await request.post('/renren-fast/api/user/login', params);
  return response.data;
};

// 3. 获取个人信息
export const getUserInfo = async (): Promise<UserInfo> => {
  const response = await request.get('/renren-fast/api/user/info');
  return response.data;
};

// 4. 修改信息
export const updateUserInfo = async (params: UpdateUserParams): Promise<void> => {
  await request.put('/renren-fast/api/user/update', params);
};

// 5. 修改密码
export const updatePassword = async (params: UpdatePasswordParams): Promise<void> => {
  await request.put('/renren-fast/api/user/password', params);
};

// 6. 数据看板
export const getDashboard = async (): Promise<DashboardData> => {
  const response = await request.get('/renren-fast/api/user/dashboard');
  return response.data;
};

// 7. 入校日历
export const getCalendar = async (month: string): Promise<CalendarEvent[]> => {
  const response = await request.get('/renren-fast/api/user/calendar', { params: { month } });
  return response.data;
};
