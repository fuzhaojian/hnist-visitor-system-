import { memo } from "react";
import { Navigate, matchRoutes, useLocation } from "react-router-dom";
import { useUserStore } from "@/stores/useUserStore";
import { routes } from "./routes";

<<<<<<< HEAD
const WHITE_LIST = ["/login", "/403", "/404", "/user", "/admin"];
=======
const WHITE_LIST = ["/login", "/403", "/404"];
>>>>>>> fuzhaojian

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

  if (!_hasHydrated) {
    return null;
  }

  if (!token && !WHITE_LIST.includes(normalizedPath)) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (token && normalizedPath === "/login") {
    const userRoles = userInfo?.roles || [];
    const isAdmin =
      userRoles.includes("管理员") || userRoles.includes("超级管理员");
<<<<<<< HEAD
    const redirectPath = isAdmin ? "/admin" : "/user";
    return <Navigate to={redirectPath} replace />;
  }

  if (
    token &&
    !permissionsLoaded &&
    !WHITE_LIST.some((path) => normalizedPath.startsWith(path))
  ) {
=======
    const redirectPath = isAdmin ? "/home" : "/user";
    return <Navigate to={redirectPath} replace />;
  }

  if (token && !permissionsLoaded && !WHITE_LIST.includes(normalizedPath)) {
>>>>>>> fuzhaojian
    return null;
  }

  const userRoles = userInfo?.roles || [];
  const isUser = userRoles.includes("普通用户");
  const isAdmin =
    userRoles.includes("管理员") || userRoles.includes("超级管理员");

<<<<<<< HEAD
  if (token && isUser && normalizedPath.startsWith("/admin")) {
=======
  if (token && isUser && normalizedPath.startsWith("/") && !normalizedPath.startsWith("/user")) {
>>>>>>> fuzhaojian
    return <Navigate to="/user" replace />;
  }

  if (token && isAdmin && normalizedPath === "/") {
<<<<<<< HEAD
    return <Navigate to="/admin" replace />;
  }

  if (
    token &&
    permissions.length > 0 &&
    !normalizedPath.startsWith("/user") &&
    !normalizedPath.startsWith("/admin")
  ) {
=======
    return <Navigate to="/home" replace />;
  }

  if (token && isUser && normalizedPath === "/") {
    return <Navigate to="/user" replace />;
  }

  if (token && permissions.length > 0 && !normalizedPath.startsWith("/user")) {
>>>>>>> fuzhaojian
    const requiredPermission = getRequiredPermission(normalizedPath);
    if (requiredPermission && !permissions.includes(requiredPermission)) {
      return <Navigate to="/403" replace />;
    }
  }

  return <>{children}</>;
});
