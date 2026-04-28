import React, { useEffect, useCallback, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Tabs, Dropdown, theme as antTheme } from 'antd'
import type { MenuProps } from 'antd'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '@/stores'
import { useShallow } from 'zustand/react/shallow'
import './index.css'

export const MultiTabs: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { token: themeToken } = antTheme.useToken()
  const { t } = useTranslation('common')
  const {
    tabs,
    activeTabKey,
    showTabs,
    tabStyle,
    addTab,
    removeTab,
    removeOtherTabs,
    removeAllTabs,
    setActiveTabKey,
  } = useAppStore(useShallow((s) => ({
    tabs: s.tabs,
    activeTabKey: s.activeTabKey,
    showTabs: s.showTabs,
    tabStyle: s.tabStyle,
    addTab: s.addTab,
    removeTab: s.removeTab,
    removeOtherTabs: s.removeOtherTabs,
    removeAllTabs: s.removeAllTabs,
    setActiveTabKey: s.setActiveTabKey,
  })))

  const homePath = '/user'

  const filteredTabs = useMemo(
    () => tabs.filter((tab) => tab.key.startsWith('/user')),
    [tabs]
  )

  const getTabLabel = useCallback((tabKey: string) => {
    const labelMap: Record<string, string> = {
      '/user': '首页',
      '/user/apply': '申请预约',
      '/user/my-applications': '我的申请',
      '/user/profile': '个人账号',
    }
    return labelMap[tabKey] || tabKey
  }, [])

  useEffect(() => {
    const label = getTabLabel(location.pathname)
    addTab({
      key: location.pathname,
      label,
      closable: location.pathname !== homePath,
    })
    setActiveTabKey(location.pathname)
  }, [location.pathname, addTab, setActiveTabKey, getTabLabel])

  const handleTabChange = useCallback(
    (key: string) => {
      navigate(key)
    },
    [navigate]
  )

  const handleTabEdit = useCallback(
    (targetKey: React.MouseEvent | React.KeyboardEvent | string, action: 'add' | 'remove') => {
      if (action === 'remove' && typeof targetKey === 'string') {
        removeTab(targetKey)
        const { activeTabKey: newActive } = useAppStore.getState()
        if (targetKey === location.pathname) {
          navigate(newActive)
        }
      }
    },
    [removeTab, navigate, location.pathname]
  )

  const getContextMenuItems = useCallback(
    (tabKey: string): MenuProps['items'] => [
      {
        key: 'refresh',
        label: t('refreshCurrent'),
        onClick: ({ domEvent }) => {
          domEvent.stopPropagation()
          navigate(tabKey, { replace: true })
        },
      },
      {
        key: 'close',
        label: t('closeCurrent'),
        disabled: tabKey === homePath,
        onClick: ({ domEvent }) => {
          domEvent.stopPropagation()
          removeTab(tabKey)
          const { activeTabKey: newActive } = useAppStore.getState()
          if (tabKey === location.pathname) {
            navigate(newActive)
          }
        },
      },
      { type: 'divider' as const },
      {
        key: 'closeOthers',
        label: t('closeOthers'),
        onClick: ({ domEvent }) => {
          domEvent.stopPropagation()
          removeOtherTabs(tabKey, '/user')
          navigate(tabKey)
        },
      },
      {
        key: 'closeAll',
        label: t('closeAll'),
        onClick: ({ domEvent }) => {
          domEvent.stopPropagation()
          removeAllTabs('/user', homePath)
          navigate(homePath)
        },
      },
    ],
    [removeTab, removeOtherTabs, removeAllTabs, navigate, location.pathname, t]
  )

  if (!showTabs) return null

  const isClosableStyle = tabStyle === 'card' || tabStyle === 'chrome'

  const tabItems = filteredTabs.map((tab) => ({
    key: tab.key,
    label: (
      <Dropdown
        menu={{ items: getContextMenuItems(tab.key) }}
        trigger={['contextMenu']}
      >
        <span className="multi-tab-label">{getTabLabel(tab.key)}</span>
      </Dropdown>
    ),
    closable: isClosableStyle ? tab.closable : false,
  }))

  return (
    <div
      className={`multi-tabs-wrapper multi-tabs-${tabStyle}`}
      style={{
        padding: '0 8px',
        background: themeToken.colorBgContainer,
        borderBottom: `1px solid ${themeToken.colorBorderSecondary}`,
      }}
    >
      <Tabs
        type={isClosableStyle ? 'editable-card' : 'line'}
        size="small"
        activeKey={activeTabKey}
        onChange={handleTabChange}
        onEdit={isClosableStyle ? handleTabEdit : undefined}
        hideAdd
        items={tabItems}
      />
    </div>
  )
}
