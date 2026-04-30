import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  message,
  Space,
  Table,
  Popconfirm,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  PhoneOutlined,
  SaveOutlined,
  ReloadOutlined,
  UserDeleteOutlined,
} from "@ant-design/icons";
import styles from "./accountAdd.module.scss";

interface AdminItem {
  id: number;
  username: string;
  phone: string;
  createTime: string;
}

const mockAdminList: AdminItem[] = [
  {
    id: 1,
    username: "admin",
    phone: "13800138000",
    createTime: "2024-01-01 10:00:00",
  },
  {
    id: 3,
    username: "zhangsan",
    phone: "13800138002",
    createTime: "2024-03-01 09:00:00",
  },
  {
    id: 4,
    username: "lisi",
    phone: "13800138003",
    createTime: "2024-03-05 11:30:00",
  },
  {
    id: 6,
    username: "zhaoliu",
    phone: "13800138005",
    createTime: "2024-03-15 08:45:00",
  },
  {
    id: 8,
    username: "zhouba",
    phone: "13800138007",
    createTime: "2024-03-25 10:10:00",
  },
  {
    id: 10,
    username: "zhengshi",
    phone: "13800138009",
    createTime: "2024-04-05 09:15:00",
  },
  {
    id: 12,
    username: "xiaohong",
    phone: "13800138011",
    createTime: "2024-04-15 11:45:00",
  },
];

const AccountAddPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [adminList, setAdminList] = useState<AdminItem[]>(mockAdminList);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();

      const newId = Math.max(...adminList.map((item) => item.id)) + 1;
      const now = new Date();
      const createTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
      const newAdmin: AdminItem = {
        id: newId,
        username: values.username,
        phone: values.phone,
        createTime,
      };

      setAdminList([...adminList, newAdmin]);
      message.success("管理员账号添加成功");
      form.resetFields();
    } catch (error) {
      console.error("表单验证失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  const handleRevokeAdmin = (record: AdminItem) => {
    if (record.username === "admin") {
      message.warning("超级管理员不能撤销");
      return;
    }
    setAdminList(adminList.filter((item) => item.id !== record.id));
    message.success(`已撤销 ${record.username} 的管理员权限`);
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id", width: 80 },
    { title: "用户名", dataIndex: "username", key: "username", width: 150 },
    { title: "手机号", dataIndex: "phone", key: "phone", width: 150 },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 180,
    },
    {
      title: "操作",
      key: "action",
      width: 120,
      render: (_: any, record: AdminItem) => {
        if (record.username === "admin") {
          return <span style={{ color: "#999" }}>-</span>;
        }
        return (
          <Popconfirm
            title="确认撤销"
            description={`确定要撤销 ${record.username} 的管理员权限吗？`}
            onConfirm={() => handleRevokeAdmin(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="link"
              size="small"
              danger
              icon={<UserDeleteOutlined />}
            >
              撤销
            </Button>
          </Popconfirm>
        );
      },
    },
  ];

  return (
    <div>
      <Card className={styles.pageCard}>
        <div className={styles.header}>
          <h2 className={styles.pageTitle}>添加管理员账号</h2>
        </div>

        <Form form={form} layout="inline" className={styles.form}>
          <Form.Item
            name="username"
            rules={[
              { required: true, message: "请输入用户名" },
              { min: 3, max: 20, message: "用户名长度为3-20个字符" },
              {
                pattern: /^[a-zA-Z0-9_]+$/,
                message: "用户名只能包含字母、数字和下划线",
              },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="用户名"
              style={{ width: 180 }}
            />
          </Form.Item>

          <Form.Item
            name="phone"
            rules={[
              { required: true, message: "请输入手机号" },
              { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号" },
            ]}
          >
            <Input
              prefix={<PhoneOutlined />}
              placeholder="手机号"
              style={{ width: 180 }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "请输入密码" },
              { min: 6, max: 20, message: "密码长度为6-20个字符" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              style={{ width: 180 }}
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                loading={loading}
                onClick={handleSubmit}
              >
                添加
              </Button>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>

        <div className={styles.tableSection}>
          <h3 className={styles.sectionTitle}>管理员列表</h3>
          <Table
            columns={columns}
            dataSource={adminList}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            size="middle"
          />
        </div>
      </Card>
    </div>
  );
};

export default AccountAddPage;
