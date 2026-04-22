import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Typography, Select, Input, DatePicker, message } from 'antd'
import { ShoppingCartOutlined, CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'

const { Title, Text } = Typography
const { Option } = Select
const { RangePicker } = DatePicker

const OrdersPage = () => {
  const { t } = useTranslation('common')
  const [status, setStatus] = useState('')
  const [searchText, setSearchText] = useState('')

  const orderData = [
    {
      key: '1',
      orderNo: '202401010001',
      amount: 199.99,
      status: 'processing',
      createTime: '2024-01-01 10:00:00',
      products: [
        { name: '商品1', price: 99.99, quantity: 1 },
        { name: '商品2', price: 99.99, quantity: 1 },
      ],
    },
    {
      key: '2',
      orderNo: '202401020002',
      amount: 299.99,
      status: 'completed',
      createTime: '2024-01-02 14:30:00',
      products: [
        { name: '商品3', price: 299.99, quantity: 1 },
      ],
    },
    {
      key: '3',
      orderNo: '202401030003',
      amount: 499.99,
      status: 'cancelled',
      createTime: '2024-01-03 09:15:00',
      products: [
        { name: '商品4', price: 199.99, quantity: 2 },
        { name: '商品5', price: 99.99, quantity: 1 },
      ],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <ClockCircleOutlined style={{ color: '#1890ff' }} />
      case 'completed':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />
      case 'cancelled':
        return <CloseCircleOutlined style={{ color: '#f5222d' }} />
      default:
        return null
    }
  }

  const getStatusTag = (status: string) => {
    switch (status) {
      case 'processing':
        return <Tag color="blue">{t('user:orderStatus:processing')}</Tag>
      case 'completed':
        return <Tag color="green">{t('user:orderStatus:completed')}</Tag>
      case 'cancelled':
        return <Tag color="red">{t('user:orderStatus:cancelled')}</Tag>
      default:
        return null
    }
  }

  const columns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: '商品',
      dataIndex: 'products',
      key: 'products',
      render: (products: any[]) => (
        <div>
          {products.map((product, index) => (
            <div key={index} style={{ marginBottom: 4 }}>
              {product.name} × {product.quantity}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => <Text type="danger">¥{amount.toFixed(2)}</Text>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Space>
          {getStatusIcon(status)}
          {getStatusTag(status)}
        </Space>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button size="small">{t('user:view')}</Button>
          {record.status === 'processing' && (
            <Button size="small" type="primary">{t('user:pay')}</Button>
          )}
        </Space>
      ),
    },
  ]

  return (
    <div style={{ minHeight: '100%' }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 16 }}>
          <Title level={4} style={{ margin: 0 }}>{t('user:orders')}</Title>
          <Space style={{ flex: 1, justifyContent: 'flex-end' }}>
            <Input
              placeholder="搜索订单号"
              style={{ width: 200 }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Select
              placeholder="订单状态"
              style={{ width: 120 }}
              value={status}
              onChange={setStatus}
            >
              <Option value="">全部</Option>
              <Option value="processing">{t('user:orderStatus:processing')}</Option>
              <Option value="completed">{t('user:orderStatus:completed')}</Option>
              <Option value="cancelled">{t('user:orderStatus:cancelled')}</Option>
            </Select>
            <RangePicker style={{ width: 300 }} />
            <Button type="primary">{t('search')}</Button>
          </Space>
        </div>

        <Table columns={columns} dataSource={orderData} />
      </Card>
    </div>
  )
}

export default OrdersPage
