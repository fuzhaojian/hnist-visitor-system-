import { createBrowserRouter } from "react-router-dom";
import Login from "@/pages/Login";
import UserApply from "@/pages/UserApply";
import AdminManage from "@/pages/AdminManage";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/apply",
    element: <UserApply />,
  },
  {
    path: "/admin",
    element: <AdminManage />,
  },
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "*",
    element: <div>页面不存在</div>,
  },
]);

export default router;
