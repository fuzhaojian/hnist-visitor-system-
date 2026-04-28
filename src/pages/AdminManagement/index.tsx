import React, { useState } from "react";
import HomePage from "./home/index";
import RecordPage from "./record/index";
import TimeManagementPage from "./time-management";
import AccountListPage from "./accountList/accountList";
import AccountAddPage from "./accountAdd/accountAdd";
import AccountPasswordPage from "./accountPsw/accountPsw";
import AdminLayout from "@/layouts/AdminLayout";

type PageType =
  | "home"
  | "account-list"
  | "account-add"
  | "account-password"
  | "query-record"
  | "settings"
  | "approval"
  | "time-management";

const AdminManagement: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>("home");

  const handleEditPassword = () => {
    setCurrentPage("account-password");
  };

  const handleBackToList = () => {
    setCurrentPage("account-list");
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "query-record":
        return <RecordPage />;
      case "account-list":
        return <AccountListPage />;
      case "account-add":
        return <AccountAddPage />;
      case "account-password":
        return <AccountPasswordPage onBack={handleBackToList} />;
      case "settings":
        return (
          <div style={{ padding: "20px" }}>
            <h2>系统设置</h2>
            <p>页面开发中...</p>
          </div>
        );
      case "approval":
        return (
          <div style={{ padding: "20px" }}>
            <h2>审批申请</h2>
            <p>页面开发中...</p>
          </div>
        );
      case "time-management":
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
