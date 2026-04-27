import { memo } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useUserStore } from '@/stores/useUserStore'
import { getToken } from '@/utils/storage'

export const Guard = memo(function Guard({ children }: { children: React.ReactNode }) {
  const { _hasHydrated } = useUserStore()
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
    return <Navigate to="/user" replace />
  }

  return <>{children}</>
})
