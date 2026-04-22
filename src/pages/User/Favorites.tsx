import { useState } from 'react'
import { Card, Row, Col, Button, Typography, Checkbox, message } from 'antd'
import { StarOutlined, ShoppingCartOutlined, DeleteOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'

const { Title, Text } = Typography

const FavoritesPage = () => {
  const { t } = useTranslation('common')
  const [selected, setSelected] = useState<string[]>([])

  const favoriteData = [
    {
      key: '1',
      id: '1001',
      name: '商品1',
      price: 99.99,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20image%201&image_size=square',
      sold: 1234,
    },
    {
      key: '2',
      id: '1002',
      name: '商品2',
      price: 199.99,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20image%202&image_size=square',
      sold: 5678,
    },
    {
      key: '3',
      id: '1003',
      name: '商品3',
      price: 299.99,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20image%203&image_size=square',
      sold: 9012,
    },
    {
      key: '4',
      id: '1004',
      name: '商品4',
      price: 399.99,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20image%204&image_size=square',
      sold: 3456,
    },
  ]

  const handleSelect = (id: string, checked: boolean) => {
    if (checked) {
      setSelected([...selected, id])
    } else {
      setSelected(selected.filter(item => item !== id))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelected(favoriteData.map(item => item.id))
    } else {
      setSelected([])
    }
  }

  const handleDelete = () => {
    if (selected.length === 0) {
      message.warning('请选择要删除的商品')
      return
    }
    message.success(`已删除 ${selected.length} 个商品`)
    setSelected([])
  }

  return (
    <div style={{ minHeight: '100%' }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Title level={4} style={{ margin: 0 }}>{t('user:favorites')}</Title>
          <Button type="default" danger icon={<DeleteOutlined />} onClick={handleDelete} disabled={selected.length === 0}>
            删除选中 ({selected.length})
          </Button>
        </div>

        <Row gutter={[16, 16]}>
          {favoriteData.map((item) => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.key}>
              <Card hoverable>
                <div style={{ position: 'relative' }}>
                  <div style={{ height: 160, background: '#f0f0f0', borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={item.image} alt={item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <Checkbox 
                    style={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }} 
                    checked={selected.includes(item.id)}
                    onChange={(e) => handleSelect(item.id, e.target.checked)}
                  />
                  <div style={{ position: 'absolute', top: 8, left: 8, zIndex: 1 }}>
                    <StarOutlined style={{ color: '#fadb14' }} />
                  </div>
                </div>
                <Text strong style={{ display: 'block', marginBottom: 8, height: 40, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {item.name}
                </Text>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text type="danger" style={{ fontSize: 16 }}>¥{item.price.toFixed(2)}</Text>
                  <Text type="secondary">{t('user:soldCount', { count: item.sold })}</Text>
                </div>
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  <Button type="primary" icon={<ShoppingCartOutlined />} style={{ flex: 1 }}>加入购物车</Button>
                  <Button danger icon={<DeleteOutlined />} onClick={() => handleSelect(item.id, true) && handleDelete()}>
                    删除
                  </Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {favoriteData.length === 0 && (
          <div style={{ textAlign: 'center', padding: '64px 0' }}>
            <StarOutlined style={{ fontSize: 48, color: '#ccc' }} />
            <Text type="secondary" style={{ display: 'block', marginTop: 16 }}>暂无收藏商品</Text>
          </div>
        )}
      </Card>
    </div>
  )
}

export default FavoritesPage
