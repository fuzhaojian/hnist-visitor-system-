import { type RouteObject, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { userRoutes } from "./modules/user";
import UserLayout from "@/components/layout/UserLayout";
import AdminLayout from "@/layouts/AdminLayout";
import { NotFoundPage } from "@/pages/Exception/404";
import { ForbiddenPage } from "@/pages/Exception/403";
import {
  AccountListPage,
  AccountAddPage,
  AccountPasswordPage,
} from "@/pages/AdminManagement/account";

const Login = lazy(() =>
  import("@/pages/Login").then((m) => ({ default: m.LoginPage })),
);

const HomePage = lazy(() => import("@/pages/home"));
const RecordPage = lazy(() => import("@/pages/record"));
const TimeManagementPage = lazy(() => import("@/pages/time-management"));
const SettingsPage = lazy(() => import("@/pages/settings"));
const AuditPage = lazy(() => import("@/pages/audit"));

const LoginFallback = () => (
  <div style={{ display: "flex", height: "100vh" }}>
    <div
      style={{
        flex: 1,
        background:
          "linear-gradient(145deg, #001529 0%, #003a8c 50%, #0050b3 100%)",
      }}
    />
    <div style={{ width: 480, background: "#fff" }} />
  </div>
);

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: (
      <Suspense fallback={<LoginFallback />}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: "/403",
    element: <ForbiddenPage />,
  },
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      {
        path: "",
        element: (
          <Suspense fallback={null}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: "home",
        element: (
          <Suspense fallback={null}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: "account-list",
        element: (
          <Suspense fallback={null}>
            <AccountListPage />
          </Suspense>
        ),
      },
      {
        path: "account-add",
        element: (
          <Suspense fallback={null}>
            <AccountAddPage />
          </Suspense>
        ),
      },
      {
        path: "account-password",
        element: (
          <Suspense fallback={null}>
            <AccountPasswordPage />
          </Suspense>
        ),
      },
      {
        path: "query-record",
        element: (
          <Suspense fallback={null}>
            <RecordPage />
          </Suspense>
        ),
      },
      {
        path: "time-management",
        element: (
          <Suspense fallback={null}>
            <TimeManagementPage />
          </Suspense>
        ),
      },
      {
        path: "settings",
        element: (
          <Suspense fallback={null}>
            <SettingsPage />
          </Suspense>
        ),
      },
      {
        path: "approval",
        element: (
          <Suspense fallback={null}>
            <AuditPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/user",
    element: <UserLayout />,
    children: userRoutes,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
];
