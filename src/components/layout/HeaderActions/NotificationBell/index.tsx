import { useState } from 'react'
import { Popover, Tooltip, Grid } from 'antd'
import { BellOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { useMessageStore } from '@/stores'
import { ActionIcon } from '../ActionIcon'
import './NotificationBell.css'

export const NotificationBell: React.FC = () => {
  const { t: tCommon } = useTranslation()
  const [open, setOpen] = useState(false)
  const screens = Grid.useBreakpoint()
  const isMobile = !screens.md
  const { unreadCount } = useMessageStore()

  const content = (
    <div style={{ padding: '12px 0', textAlign: 'center', color: 'rgba(0,0,0,0.45)' }}>
      暂无新消息
    </div>
  )

  return (
    <Popover
      content={content}
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      placement="bottomRight"
      arrow={false}
      rootClassName="notification-bell-popover"
    >
      <Tooltip title={isMobile ? '' : tCommon('notifications')} open={open ? false : undefined}>
        <ActionIcon style={{ position: 'relative' }}>
          <BellOutlined />
          {unreadCount.total > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 4,
                right: 4,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#ff4d4f',
              }}
            />
          )}
        </ActionIcon>
      </Tooltip>
    </Popover>
  )
}
