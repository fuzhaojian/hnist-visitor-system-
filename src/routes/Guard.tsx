import { memo } from "react";
import { Navigate, matchRoutes, useLocation } from "react-router-dom";
import { useUserStore } from "@/stores/useUserStore";
import { routes } from "./routes";

const WHITE_LIST = ["/login", "/403", "/404", "/user", "/adminmanage"];

type RouteHandle = { permission?: string };

const getRequiredPermission = (pathname: string): string | undefined => {
  const matches = matchRoutes(routes, pathname);
  if (!matches) return undefined;

  for (let i = matches.length - 1; i >= 0; i -= 1) {
    const handle = matches[i].route.handle as RouteHandle | undefined;
    if (handle?.permission) return handle.permission;
  }

  return undefined;
};

export const Guard = memo(function Guard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token, permissions, userInfo, _hasHydrated, permissionsLoaded } =
    useUserStore();
  const location = useLocation();
  const normalizedPath = location.pathname.replace(/\/+$/, "") || "/";

  console.log("Guard - token:", token ? "存在" : "不存在");
  console.log("Guard - normalizedPath:", normalizedPath);
  console.log("Guard - userInfo:", userInfo);

  if (!_hasHydrated) {
    return null;
  }

  if (!token && normalizedPath !== "/login") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (token && normalizedPath === "/login") {
    const userRoles = userInfo?.roles || [];
    const isAdmin =
      userRoles.includes("管理员") || userRoles.includes("超级管理员");
    const redirectPath = isAdmin ? "/adminmanage" : "/user";
    console.log("Guard - 从登录页跳转到:", redirectPath, "isAdmin:", isAdmin);
    return <Navigate to={redirectPath} replace />;
  }

  if (token && !permissionsLoaded && !WHITE_LIST.includes(normalizedPath)) {
    return null;
  }

  const userRoles = userInfo?.roles || [];
  const isUser = userRoles.includes("普通用户");
  const isAdmin =
    userRoles.includes("管理员") || userRoles.includes("超级管理员");

  if (token && isUser && normalizedPath.startsWith("/adminmanage")) {
    return <Navigate to="/user" replace />;
  }

  if (token && isAdmin && normalizedPath === "/") {
    return <Navigate to="/adminmanage" replace />;
  }

  if (token && isUser && normalizedPath === "/") {
    return <Navigate to="/user" replace />;
  }

  if (
    token &&
    permissions.length > 0 &&
    !normalizedPath.startsWith("/user") &&
    !normalizedPath.startsWith("/adminmanage")
  ) {
    const requiredPermission = getRequiredPermission(normalizedPath);
    if (requiredPermission && !permissions.includes(requiredPermission)) {
      return <Navigate to="/403" replace />;
    }
  }

  return <>{children}</>;
});
