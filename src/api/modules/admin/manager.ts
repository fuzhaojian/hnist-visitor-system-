import { get, post, del } from "@/utils/request";

export interface UserItem {
  id: number;
  username: string;
  phone: string;
  status: number;
  createTime: string;
}

export interface ManagerItem {
  id: number;
  username: string;
  phone: string;
  createTime: string;
}

export interface UserListResponse {
  list: UserItem[];
  total: number;
}

export interface ManagerListResponse {
  list: ManagerItem[];
  total: number;
}

export interface AddManagerParams {
  username: string;
  phone: string;
  password: string;
}

export interface BlacklistParams {
  id: number;
  status: number;
}

export interface ChangePasswordParams {
  newPassword: string;
}

export const getUserList = (params?: {
  username?: string;
  phone?: string;
  status?: number;
}) => {
  return get<UserListResponse>("/admin/user/list", { params });
};

export const getManagerList = () => {
  return get<ManagerListResponse>("/admin/manager/list");
};

export const addManager = (data: AddManagerParams) => {
  return post<{ code: number; msg: string }>("/admin/manager/add", data);
};

export const deleteManager = (id: number) => {
  return del<{ code: number; msg: string }>(`/admin/manager/delete/${id}`);
};

export const setBlacklist = (data: BlacklistParams) => {
  return post<{ code: number; msg: string }>("/admin/manager/blacklist", data);
};

export const deleteUser = (id: number) => {
  return del<{ code: number; msg: string }>(`/admin/user/delete/${id}`);
};  

export const changePassword = (data: ChangePasswordParams) => {
  return post<{ code: number; msg: string }>("/sys/password", data);
};
