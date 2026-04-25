# Skill：Frontend React Dev（Vite+TS+AntD+Zustand）

适用：中后台管理系统、React 前端项目

## 1. 技术栈规范

- 构建工具：Vite（非 CRA）
- 语言：TypeScript（严格模式）
- UI 库：Ant Design v5
- 状态管理：Zustand（简单）/ Redux Toolkit（复杂）
- 路由：React Router v6（懒加载）
- 样式：SCSS Module / CSS-in-JS（优先 module）
- 代码规范：ESLint + Prettier，单文件≤300行

## 2. 目录结构（强制）

/src
/assets # 静态资源
/components # 通用组件（Button/Table/Form）
/hooks # 自定义 hooks
/layouts # 布局组件
/pages # 页面（按模块分文件夹）
/store # Zustand/Redux
/utils # 工具函数
/api # 请求封装（axios）
App.tsx
main.tsx

## 3. 组件开发规则

- 函数组件 + TS 接口定义 Props
- 复用 AntD 组件，不重复造轮子
- 表单用 AntD Form + 校验规则
- 列表用 AntD Table + 分页封装
- 权限：路由级 + 组件级（useAuth hook）

## 4. 工作流（你要做什么，AI 自动执行）

1. 新建页面：生成页面骨架 → 路由配置 → 权限判断 → 引入公共组件
2. 接口对接：生成 axios 请求 → 定义接口 TS 类型 → 封装到 /api
3. 状态管理：新建 Zustand store → 定义 state/actions → 组件中 useStore
4. 样式编写：SCSS Module，命名与组件一致
5. 代码审查：自动格式化、ESLint 修复、删除无用代码

## 5. MCP 工具调用（必须启用）

- 文件读写：读取/写入 src 下的 tsx/scss/ts 文件
- 终端执行：vite dev、npm install、eslint fix
- 浏览器调试：获取 DOM 结构、Redux/Zustand 状态
- 代码生成：根据 Figma/需求生成组件代码
