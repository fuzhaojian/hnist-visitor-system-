import { Layout, Menu, Avatar, Dropdown } from 'antd';
import {
  AuditOutlined,
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import styles from './MainLayout.module.scss';

const { Header, Sider, Content } = Layout;

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
      children: [
        {
          key: '/settings',
          label: '所有设置',
        },
      ],
    },
    {
      key: 'audit',
      icon: <AuditOutlined />,
      label: '审核申请',
      children: [
        {
          key: '/audit',
          label: '审批入校登记',
        },
      ],
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  // 获取当前选中的菜单项
  const getSelectedKeys = () => {
    return [location.pathname];
  };

  // 获取需要展开的子菜单
  const getOpenKeys = () => {
    if (location.pathname.startsWith('/settings')) {
      return ['settings'];
    }
    if (location.pathname.startsWith('/audit')) {
      return ['audit'];
    }
    return [];
  };

  return (
    <Layout className={styles.mainLayout}>
      <Sider trigger={null} collapsible theme="dark" width={220}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎓</span>
          <span className={styles.logoText}>河科院访客系统</span>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={getSelectedKeys()}
          defaultOpenKeys={getOpenKeys()}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header className={styles.header}>
          <div className={styles.headerRight}>
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
            >
              <div className={styles.userInfo}>
                <Avatar icon={<UserOutlined />} />
                <span className={styles.userName}>管理员</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className={styles.content}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
