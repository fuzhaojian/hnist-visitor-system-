import { useEffect } from 'react'
import { Card, Row, Col, Statistic, Typography, Space, Button, Tag, Divider } from 'antd'
import { DashboardOutlined, ShoppingCartOutlined, UserOutlined, StarOutlined, ClockCircleOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { useUserStore } from '@/stores'

const { Title, Text } = Typography

const UserDashboardPage = () => {
  const { userInfo } = useUserStore()
  const { t } = useTranslation('common')

  const stats = [
    {
      title: t('user:orderCount'),
      value: 128,
      icon: <ShoppingCartOutlined />,
      color: '#108ee9'
    },
    {
      title: t('user:favorites'),
      value: 32,
      icon: <StarOutlined />,
      color: '#f5222d'
    },
    {
      title: t('user:points'),
      value: 1250,
      icon: <UserOutlined />,
      color: '#52c41a'
    },
    {
      title: t('user:coupons'),
      value: 8,
      icon: <ClockCircleOutlined />,
      color: '#fa8c16'
    }
  ]

  return (
    <div style={{ minHeight: '100vh', padding: '24px' }}>
      {/* 欢迎区域 */}
      <Card style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <Title level={4} style={{ marginBottom: 8 }}>
              {t('user:welcome', { name: userInfo?.nickname || userInfo?.username })}
            </Title>
            <Text type="secondary">{t('user:lastLogin', { time: new Date().toLocaleString() })}</Text>
          </div>
          <Space>
            <Button type="primary">{t('user:profile')}</Button>
            <Button>{t('user:orders')}</Button>
          </Space>
        </div>
      </Card>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 最近订单 */}
      <Card title={t('user:recentOrders')} style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[1, 2, 3].map((order) => (
            <div key={order} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16, border: '1px solid #f0f0f0', borderRadius: 8 }}>
              <div>
                <Text strong>订单号: {order}20240101000{order}</Text>
                <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                  <Tag color="blue">{t('user:orderStatus:processing')}</Tag>
                  <Text type="secondary">{new Date().toLocaleString()}</Text>
                </div>
              </div>
              <Space>
                <Button size="small">{t('user:view')}</Button>
                <Button size="small" type="primary">{t('user:pay')}</Button>
              </Space>
            </div>
          ))}
        </div>
      </Card>

      {/* 推荐商品 */}
      <Card title={t('user:recommendations')}>
        <Row gutter={[16, 16]}>
          {[1, 2, 3, 4].map((item) => (
            <Col xs={24} sm={12} md={6} key={item}>
              <Card hoverable>
                <div style={{ height: 120, background: '#f0f0f0', borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShoppingCartOutlined style={{ fontSize: 32, color: '#999' }} />
                </div>
                <Text strong style={{ display: 'block', marginBottom: 8 }}>{t('user:productName', { id: item })}</Text>
                <Text type="danger" style={{ marginRight: 16 }}>¥{item * 100}</Text>
                <Text type="secondary">{t('user:soldCount', { count: item * 50 })}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  )
}

export default UserDashboardPage
