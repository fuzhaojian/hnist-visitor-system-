// 导出配置好的 axios 实例
export { default as request } from '@/api/modules/setting/request';

// A 用户端接口
export * from './modules/setting/user';
export * from './modules/auidt/application';
export * from './modules/setting/record';

// B 管理端接口
export * from './modules/setting/visitor';
export * from './modules/auidt/admin-application';
export * from './modules/auidt/audit';

// C 认证与系统接口
export * from './modules/auidt/auth';
export * from './manager';
export * from './config';
export * from './monitor';

// 设置相关（原有）
export * from './modules/setting/settings';
