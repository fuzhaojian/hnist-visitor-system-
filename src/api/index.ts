// 导出配置好的 axios 实例
export { default as request } from '@/api/request';

// A 用户端接口
export * from './user';
export * from './application';
export * from './record';

// B 管理端接口
export * from './visitor';
export * from './admin-application';
export * from './audit';

// C 认证与系统接口
export * from './auth';
export * from './manager';
export * from './config';
export * from './monitor';

// 设置相关（原有）
export * from './settings';
