import { memo } from 'react'
import { Layout, Menu, Button, Avatar, Dropdown, Space, Badge } from 'antd'
import { UserOutlined, HomeOutlined, SettingOutlined, ShoppingCartOutlined, StarOutlined, LogoutOutlined } from '@ant-design/icons'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useUserStore, useAppStore } from '@/stores'
import { useTranslation } from 'react-i18next'

const { Header, Content, Sider } = Layout

const UserLayout = () => {
  const navigate = useNavigate()
  const { userInfo, logout } = useUserStore()
  const { setSystemName } = useAppStore()
  const { t } = useTranslation('common')

  const menuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: <Link to="/user">{t('user:home')}</Link>,
    },
    {
      key: 'orders',
      icon: <ShoppingCartOutlined />,
      label: <Link to="/user/orders">{t('user:orders')}</Link>,
    },
    {
      key: 'favorites',
      icon: <StarOutlined />,
      label: <Link to="/user/favorites">{t('user:favorites')}</Link>,
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: <Link to="/user/profile">{t('user:profile')}</Link>,
    },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const userMenu = [
    {
      key: 'profile',
      label: <Link to="/user/profile">{t('profileCenter')}</Link>,
    },
    {
      key: 'logout',
      label: (
        <div onClick={handleLogout} style={{ cursor: 'pointer' }}>
          {t('logoutBtn')}
        </div>
      ),
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 'bold', marginRight: 48, color: '#1890ff' }}>
            {t('user:systemName')}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Badge count={5} showZero>
            <Button type="text" icon={<ShoppingCartOutlined />} />
          </Badge>
          <Dropdown menu={{ items: userMenu }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <Avatar size="small" icon={<UserOutlined />} />
              <span>{userInfo?.nickname || userInfo?.username}</span>
            </div>
          </Dropdown>
        </div>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}>
          <Menu
            mode="inline"
            items={menuItems}
            style={{ height: '100%', borderRight: 0 }}
            defaultSelectedKeys={['home']}
          />
        </Sider>
        <Content style={{ padding: 24, background: '#f0f2f5' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default memo(UserLayout)
