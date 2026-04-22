import { lazy } from 'react'
import { UserOutlined, HomeOutlined, ShoppingCartOutlined, StarOutlined, SettingOutlined } from '@ant-design/icons'
import i18n from '@/locales'
import type { AppRouteConfig } from '@/config/routes/types'
import { generateRoutes } from '@/config/routes/types'
import type { RouteObject } from 'react-router-dom'

const UserDashboard = lazy(() => import('@/pages/User/Dashboard'))
const UserOrders = lazy(() => import('@/pages/User/Orders'))
const UserFavorites = lazy(() => import('@/pages/User/Favorites'))
const UserProfile = lazy(() => import('@/pages/User/Profile'))

const userRouteConfig: AppRouteConfig[] = [
  {
    index: true,
    component: UserDashboard,
    name: i18n.t('user:home'),
    icon: <HomeOutlined />,
    permission: 'user',
  },
  {
    path: 'orders',
    component: UserOrders,
    name: i18n.t('user:orders'),
    icon: <ShoppingCartOutlined />,
    permission: 'user',
  },
  {
    path: 'favorites',
    component: UserFavorites,
    name: i18n.t('user:favorites'),
    icon: <StarOutlined />,
    permission: 'user',
  },
  {
    path: 'profile',
    component: UserProfile,
    name: i18n.t('user:profile'),
    icon: <UserOutlined />,
    permission: 'user',
  },
]

export const userRoutes: RouteObject[] = generateRoutes(userRouteConfig)
