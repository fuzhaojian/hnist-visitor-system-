import { memo, useMemo } from "react";
import { Layout, Menu, Avatar, Dropdown, message } from "antd";
import {
  UserOutlined,
  HomeOutlined,
  FormOutlined,
  UnorderedListOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useUserStore, useAppStore } from "@/stores";
import { useTranslation } from "react-i18next";
import { logoutApi } from "@/api/modules/login/login";
import logo from "@/assets/images/logo.png";

const { Header, Content, Sider } = Layout;

const UserLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo, logout } = useUserStore();
  const { setSystemName } = useAppStore();
  const { t } = useTranslation("common");

  const menuItems = [
    {
      key: "/user",
      icon: <HomeOutlined />,
      label: <Link to="/user">首页</Link>,
    },
    {
      key: "/user/apply",
      icon: <FormOutlined />,
      label: <Link to="/user/apply">申请预约</Link>,
    },
    {
      key: "/user/my-applications",
      icon: <UnorderedListOutlined />,
      label: <Link to="/user/my-applications">我的申请</Link>,
    },
    {
      key: "/user/profile",
      icon: <UserOutlined />,
      label: <Link to="/user/profile">个人账号</Link>,
    },
  ];

  const selectedKey = useMemo(() => {
    if (location.pathname === "/user/apply") return "/user/apply";
    if (location.pathname === "/user/my-applications")
      return "/user/my-applications";
    if (location.pathname === "/user/profile") return "/user/profile";
    return "/user";
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error("退出登录接口调用失败:", error);
    } finally {
      logout();
      message.success("已退出登录");
      navigate("/login");
    }
  };

  const userMenu = [
    {
      key: "profile",
      label: <Link to="/user/profile">{t("profileCenter")}</Link>,
    },
    {
      key: "logout",
      label: (
        <div onClick={handleLogout} style={{ cursor: "pointer" }}>
          {t("logoutBtn")}
        </div>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          paddingRight: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Dropdown menu={{ items: userMenu }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
              }}
            >
              <Avatar size="small" icon={<UserOutlined />} />
              <span>{userInfo?.nickname || userInfo?.username}</span>
            </div>
          </Dropdown>
        </div>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: "#275280ff" }}>  
          <div
            style={{
              height: "70px",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#275280ff",    // 背景颜色
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 0,
                marginRight: "30px",
                cursor: "pointer",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={logo}
                alt="管理系统"
                style={{
                  width: "140px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />
              <h1
                style={{
                  fontSize: "25px",
                  fontWeight: "700",
                  color: "#fff",
                  margin: 0,
                  marginLeft: "-30px",
                  whiteSpace: "nowrap",
                }}
              >
                ERS
              </h1>
            </div>
          </div>
          <Menu
            mode="inline"
            items={menuItems}
            style={{
              height: "100%",
              borderRight: 0,
              backgroundColor: "transparent",
            }}
            selectedKeys={[selectedKey]}
          />
        </Sider>
        <Content style={{ padding: 24, background: "#f0f2f5" }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default memo(UserLayout);
