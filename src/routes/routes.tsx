import { type RouteObject } from "react-router-dom";
import { lazy, Suspense } from "react";
import { userRoutes } from "./modules/user";
import UserLayout from "@/components/layout/UserLayout";
import { NotFoundPage } from "@/pages/Exception/404";
import { ForbiddenPage } from "@/pages/Exception/403";

const Login = lazy(() =>
  import("@/pages/Login").then((m) => ({ default: m.LoginPage })),
);
const AdminManagement = lazy(() => import("@/pages/AdminManagement"));

const LoginFallback = () => null;

export const routes: RouteObject[] = [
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
