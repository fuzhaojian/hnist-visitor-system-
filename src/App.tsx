import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/AdminManagement/home';
import RecordPage from './pages/AdminManagement/record';
import TimeManagementPage from './pages/AdminManagement/time-management';

// 占位页面组件
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ padding: '20px' }}>
    <h2>{title}</h2>
    <p>页面开发中...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/" element={<AdminLayout />}>
          <Route path="home" element={<HomePage />} />
          <Route path="query-record" element={<RecordPage />} />
          <Route path="time-management" element={<TimeManagementPage />} />
          <Route path="account-list" element={<PlaceholderPage title="账号列表" />} />
          <Route path="account-add" element={<PlaceholderPage title="添加管理员账号" />} />
          <Route path="account-password" element={<PlaceholderPage title="修改管理员密码" />} />
          <Route path="settings" element={<PlaceholderPage title="系统设置" />} />
          <Route path="approval" element={<PlaceholderPage title="审批申请" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
