import { memo } from 'react'
import { Navigate, matchRoutes, useLocation } from 'react-router-dom'
import { useUserStore } from '@/stores/useUserStore'
import { getToken } from '@/utils/storage'
import { routes } from './routes'

const WHITE_LIST = ['/login', '/403', '/404', '/user']

type RouteHandle = { permission?: string }

const getRequiredPermission = (pathname: string): string | undefined => {
  const matches = matchRoutes(routes, pathname)
  if (!matches) return undefined

  for (let i = matches.length - 1; i >= 0; i -= 1) {
    const handle = matches[i].route.handle as RouteHandle | undefined
    if (handle?.permission) return handle.permission
  }

  return undefined
}

export const Guard = memo(function Guard({ children }: { children: React.ReactNode }) {
  const { permissions, userInfo, _hasHydrated, permissionsLoaded } = useUserStore()
  const token = getToken()
  const location = useLocation()
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/'

  if (!_hasHydrated) {
    return null
  }

  if (!token && normalizedPath !== '/login') {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (token && normalizedPath === '/login') {
    const userRoles = userInfo?.roles || []
    const redirectPath = userRoles.includes('普通用户') ? '/user' : '/'
    return <Navigate to={redirectPath} replace />
  }

  if (token && !permissionsLoaded && !WHITE_LIST.includes(normalizedPath) && !normalizedPath.startsWith('/user')) {
    return null
  }

  const userRoles = userInfo?.roles || []
  const isViewer = userRoles.includes('普通用户')

  if (token && isViewer && !normalizedPath.startsWith('/user') && normalizedPath !== '/login') {
    return <Navigate to="/user" replace />
  }

  if (token && permissions.length > 0 && !normalizedPath.startsWith('/user')) {
    const requiredPermission = getRequiredPermission(normalizedPath)
    if (requiredPermission && !permissions.includes(requiredPermission)) {
      return <Navigate to="/403" replace />
    }
  }

  return <>{children}</>
})
