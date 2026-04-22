import { useState } from 'react'
import { Card, Form, Input, Button, Avatar, Space, Typography, message } from 'antd'
import { UserOutlined, PhoneOutlined, MailOutlined, EnvironmentOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { useUserStore } from '@/stores'

const { Title, Text } = Typography

const ProfilePage = () => {
  const { userInfo, setUserInfo } = useUserStore()
  const { t } = useTranslation('common')
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const initialValues = {
    username: userInfo?.username || '',
    nickname: userInfo?.nickname || '',
    phone: userInfo?.phone || '',
    email: userInfo?.email || '',
    address: '',
  }

  const handleSubmit = async (values: any) => {
    setLoading(true)
    try {
      // 模拟保存操作
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUserInfo({ ...userInfo!, ...values })
      message.success(t('saveSuccess'))
    } catch (error) {
      message.error(t('requestFailed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100%' }}>
      <Card>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Avatar size={128} icon={<UserOutlined />} style={{ marginBottom: 16 }} />
          <Title level={4}>{userInfo?.nickname || userInfo?.username}</Title>
          <Text type="secondary">{userInfo?.username}</Text>
        </div>

        <Form
          form={form}
          layout="vertical"
          initialValues={initialValues}
          onFinish={handleSubmit}
        >
          <Form.Item
            name="username"
            label={t('username')}
            rules={[{ required: true, message: t('enterUsername') }]}
          >
            <Input prefix={<UserOutlined />} disabled />
          </Form.Item>

          <Form.Item
            name="nickname"
            label={t('nickname')}
            rules={[{ required: true, message: t('enterNickname') }]}
          >
            <Input prefix={<UserOutlined />} />
          </Form.Item>

          <Form.Item
            name="phone"
            label={t('phone')}
            rules={[{ required: true, message: '请输入手机号' }]}
          >
            <Input prefix={<PhoneOutlined />} />
          </Form.Item>

          <Form.Item
            name="email"
            label={t('email')}
            rules={[{ required: true, message: '请输入邮箱' }, { type: 'email', message: '请输入正确的邮箱格式' }]}
          >
            <Input prefix={<MailOutlined />} />
          </Form.Item>

          <Form.Item
            name="address"
            label={t('address')}
          >
            <Input prefix={<EnvironmentOutlined />} />
          </Form.Item>

          <Form.Item>
            <Space style={{ float: 'right' }}>
              <Button htmlType="button">{t('cancel')}</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                {t('save')}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default ProfilePage
