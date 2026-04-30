import React, { useState, useMemo } from "react";
import {
  Card,
  Table,
  Button,
  Input,
  Select,
  Space,
  Modal,
  Form,
  message,
  Tag,
  Pagination,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import styles from "./accountList.module.scss";

const { Option } = Select;

interface AccountItem {
  id: number;
  username: string;
  phone: string;
  status: number;
  createTime: string;
}

const mockAccounts: AccountItem[] = [
  {
    id: 1,
    username: "admin",
    phone: "13800138000",
    status: 1,
    createTime: "2024-01-01 10:00:00",
  },
  {
    id: 2,
    username: "viewer",
    phone: "13800138001",
    status: 1,
    createTime: "2024-02-15 14:30:00",
  },
  {
    id: 3,
    username: "zhangsan",
    phone: "13800138002",
    status: 1,
    createTime: "2024-03-01 09:00:00",
  },
  {
    id: 4,
    username: "lisi",
    phone: "13800138003",
    status: 1,
    createTime: "2024-03-05 11:30:00",
  },
  {
    id: 5,
    username: "wangwu",
    phone: "13800138004",
    status: 0,
    createTime: "2024-03-10 16:00:00",
  },
  {
    id: 6,
    username: "zhaoliu",
    phone: "13800138005",
    status: 1,
    createTime: "2024-03-15 08:45:00",
  },
  {
    id: 7,
    username: "sunqi",
    phone: "13800138006",
    status: 1,
    createTime: "2024-03-20 13:20:00",
  },
  {
    id: 8,
    username: "zhouba",
    phone: "13800138007",
    status: 0,
    createTime: "2024-03-25 10:10:00",
  },
  {
    id: 9,
    username: "wujiu",
    phone: "13800138008",
    status: 1,
    createTime: "2024-04-01 15:30:00",
  },
  {
    id: 10,
    username: "zhengshi",
    phone: "13800138009",
    status: 1,
    createTime: "2024-04-05 09:15:00",
  },
  {
    id: 11,
    username: "xiaoming",
    phone: "13800138010",
    status: 1,
    createTime: "2024-04-10 14:00:00",
  },
  {
    id: 12,
    username: "xiaohong",
    phone: "13800138011",
    status: 1,
    createTime: "2024-04-15 11:45:00",
  },
];

const AccountListPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [accounts] = useState<AccountItem[]>(mockAccounts);
  const [displayAccounts, setDisplayAccounts] =
    useState<AccountItem[]>(mockAccounts);
  const [current, setCurrent] = useState(1);
  const [pageSize] = useState(10);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingAccount, setEditingAccount] = useState<AccountItem | null>(
    null,
  );
  const [editForm] = Form.useForm();

  const handleQuery = () => {
    const values = form.getFieldsValue();
    const hasFilter =
      values.username || values.phone || values.status !== undefined;

    if (!hasFilter) {
      setDisplayAccounts(accounts);
      setCurrent(1);
      message.success(`已显示全部，共 ${accounts.length} 条记录`);
      return;
    }

    const filtered = accounts.filter((item) => {
      if (values.username && !item.username.includes(values.username))
        return false;
      if (values.phone && !item.phone.includes(values.phone)) return false;
      if (
        values.status !== undefined &&
        values.status !== "" &&
        item.status !== values.status
      )
        return false;
      return true;
    });

    setDisplayAccounts(filtered);
    setCurrent(1);
    message.success(`查询完成，共 ${filtered.length} 条记录`);
  };

  const handleRefresh = () => {
    form.resetFields();
    setDisplayAccounts(accounts);
    setCurrent(1);
    message.success("已重置为全部数据");
  };

  const handleDelete = (id: number, username: string) => {
    if (username === "admin") {
      message.warning("超级管理员账号不能删除");
      return;
    }
    Modal.confirm({
      title: "确认删除",
      content: `确定要删除账号 "${username}" 吗？`,
      onOk: () => {
        setDisplayAccounts(displayAccounts.filter((item) => item.id !== id));
        message.success("删除成功");
      },
    });
  };

  const handleEdit = (record: AccountItem) => {
    if (record.username === "admin") {
      message.warning("超级管理员账号信息不可修改");
      return;
    }
    setEditingAccount(record);
    editForm.setFieldsValue(record);
    setEditModalVisible(true);
  };

  const handleEditSubmit = async () => {
    try {
      const values = await editForm.validateFields();
      setDisplayAccounts(
        displayAccounts.map((item) =>
          item.id === editingAccount?.id ? { ...item, ...values } : item,
        ),
      );
      setEditModalVisible(false);
      message.success("修改成功");
    } catch (error) {
      console.error("表单验证失败:", error);
    }
  };

  const getStatusTag = (status: number) => {
    return status === 1 ? (
      <Tag color="success">正常</Tag>
    ) : (
      <Tag color="error">黑名单</Tag>
    );
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id", width: 80 },
    { title: "用户名", dataIndex: "username", key: "username", width: 150 },
    { title: "手机号", dataIndex: "phone", key: "phone", width: 150 },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: number) => getStatusTag(status),
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 180,
    },
    {
      title: "操作",
      key: "action",
      width: 150,
      render: (_: any, record: AccountItem) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id, record.username)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  const currentData = useMemo(() => {
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    return displayAccounts.slice(start, end);
  }, [displayAccounts, current, pageSize]);

  const total = displayAccounts.length;

  return (
    <div>
      <Card className={styles.pageCard}>
        <div className={styles.header}>
          <h2 className={styles.pageTitle}>用户账号列表</h2>
        </div>

        <Form form={form} layout="inline" className={styles.queryForm}>
          <Form.Item name="username" label="用户名">
            <Input placeholder="请输入用户名" allowClear />
          </Form.Item>
          <Form.Item name="phone" label="手机号">
            <Input placeholder="请输入手机号" allowClear />
          </Form.Item>
          <Form.Item name="status" label="状态">
            <Select placeholder="请选择状态" style={{ width: 120 }} allowClear>
              <Option value={1}>正常</Option>
              <Option value={0}>黑名单</Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              onClick={handleQuery}
            >
              查询
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleRefresh}
              style={{ marginLeft: 8 }}
            >
              重置
            </Button>
          </Form.Item>
        </Form>

        <Table
          columns={columns}
          dataSource={currentData}
          rowKey="id"
          loading={loading}
          pagination={false}
          bordered
          size="middle"
          className={styles.table}
        />

        <div className={styles.pagination}>
          <Pagination
            current={current}
            pageSize={pageSize}
            total={total}
            showTotal={(t) => `共 ${t} 条`}
            showQuickJumper
            onChange={(page) => setCurrent(page)}
          />
        </div>
      </Card>

      <Modal
        title="编辑账号"
        open={editModalVisible}
        onOk={handleEditSubmit}
        onCancel={() => setEditModalVisible(false)}
        width={500}
      >
        <Form form={editForm} layout="vertical">
          <Form.Item name="username" label="用户名">
            <Input disabled />
          </Form.Item>
          <Form.Item
            name="phone"
            label="手机号"
            rules={[{ required: true, message: "请输入手机号" }]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: "请选择状态" }]}
          >
            <Select placeholder="请选择状态">
              <Option value={1}>正常</Option>
              <Option value={0}>黑名单</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AccountListPage;
