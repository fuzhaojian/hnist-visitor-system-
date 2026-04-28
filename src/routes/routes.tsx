import { type RouteObject, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { userRoutes } from "./modules/user";
import UserLayout from "@/components/layout/UserLayout";
import { NotFoundPage } from "@/pages/Exception/404";
import { ForbiddenPage } from "@/pages/Exception/403";

const Login = lazy(() =>
  import("@/pages/Login").then((m) => ({ default: m.LoginPage })),
);
const AdminManagement = lazy(() =>
  import(/* webpackIgnore: true */ "@/pages/AdminManagement/index").catch(() => {
    const NotFound = () => <div style={{ padding: 40, textAlign: 'center' }}>管理后台加载中...</div>
    return { default: NotFound }
  })
);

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
    path: "/adminmanage",
    element: (
      <Suspense fallback={null}>
        <AdminManagement />
      </Suspense>
    ),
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
