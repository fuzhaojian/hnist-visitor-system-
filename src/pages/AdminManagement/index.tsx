import React, { useState } from 'react';
import HomePage from './home/index';
import RecordPage from './record/index';
import TimeManagementPage from './time-management';
import AdminLayout from '@/layouts/AdminLayout';

type PageType = 'home' | 'account-list' | 'account-add' | 'account-password' | 'query-record' | 'settings' | 'approval' | 'time-management';

const AdminManagement: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'query-record':
        return <RecordPage />;
      case 'account-list':
        return (
          <div style={{ padding: '20px' }}>
            <h2>账号列表</h2>
            <p>页面开发中...</p>
          </div>
        );
      case 'account-add':
        return (
          <div style={{ padding: '20px' }}>
            <h2>添加管理员账号</h2>
            <p>页面开发中...</p>
          </div>
        );
      case 'account-password':
        return (
          <div style={{ padding: '20px' }}>
            <h2>修改管理员密码</h2>
            <p>页面开发中...</p>
          </div>
        );
      case 'settings':
        return (
          <div style={{ padding: '20px' }}>
            <h2>系统设置</h2>
            <p>页面开发中...</p>
          </div>
        );
      case 'approval':
        return (
          <div style={{ padding: '20px' }}>
            <h2>审批申请</h2>
            <p>页面开发中...</p>
          </div>
        );
      case 'time-management':
        return <TimeManagementPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AdminLayout onPageChange={setCurrentPage}>
      {renderPageContent()}
    </AdminLayout>
  );
};

export default AdminManagement;