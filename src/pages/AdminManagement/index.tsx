import React, { useState } from "react";
import HomePage from "./home/index";
import RecordPage from "./record/index";
import TimeManagementPage from "./time-management";
import {
  AccountListPage,
  AccountAddPage,
  AccountPasswordPage,
} from "./account";
import AuditPage from "@/pages/audit";
import SettingsPage from "@/pages/settings";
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
        return <SettingsPage />;
      case "approval":
        return <AuditPage />;
      case "time-management":
        return <TimeManagementPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AdminLayout onPageChange={(page: string) => setCurrentPage(page as PageType)}>
      {renderPageContent()}
    </AdminLayout>
  );
};

export default AdminManagement;
