import React, { useState, useEffect } from "react";
import { Card, Form, Input, Button, message, Space, Descriptions } from "antd";
import {
  LockOutlined,
  SaveOutlined,
  RollbackOutlined,
} from "@ant-design/icons";
import styles from "./accountPsw.module.scss";
import { useUserStore } from "@/stores/useUserStore";

const mockAccountData: Record<
  number,
  { username: string; phone: string; role: string }
> = {
  1: { username: "admin", phone: "13800138000", role: "超级管理员" },
  2: { username: "viewer", phone: "13800138001", role: "普通用户" },
  3: { username: "zhangsan", phone: "13800138002", role: "管理员" },
  4: { username: "lisi", phone: "13800138003", role: "管理员" },
  5: { username: "wangwu", phone: "13800138004", role: "普通用户" },
  6: { username: "zhaoliu", phone: "13800138005", role: "管理员" },
  7: { username: "sunqi", phone: "13800138006", role: "普通用户" },
  8: { username: "zhouba", phone: "13800138007", role: "管理员" },
  9: { username: "wujiu", phone: "13800138008", role: "普通用户" },
  10: { username: "zhengshi", phone: "13800138009", role: "管理员" },
  11: { username: "xiaoming", phone: "13800138010", role: "普通用户" },
  12: { username: "xiaohong", phone: "13800138011", role: "管理员" },
};

const AccountPasswordPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { userInfo } = useUserStore();

  const currentAccount = userInfo?.id ? mockAccountData[userInfo.id] : null;

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();
      console.log("修改密码:", { userId: userInfo?.id, ...values });
      message.success("密码修改成功");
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

  if (!currentAccount) {
    return (
      <Card className={styles.pageCard}>
        <div className={styles.emptyState}>
          <p>无法获取当前用户信息</p>
          <Button type="primary" onClick={onBack}>
            返回账号列表
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <Card className={styles.pageCard}>
        <div className={styles.header}>
          <h2 className={styles.pageTitle}>修改密码</h2>
        </div>

        <Descriptions
          bordered
          column={1}
          className={styles.infoSection}
          style={{ maxWidth: 600, marginBottom: 24 }}
        >
          <Descriptions.Item label="用户名">
            {currentAccount.username}
          </Descriptions.Item>
          <Descriptions.Item label="手机号">
            {currentAccount.phone}
          </Descriptions.Item>
          <Descriptions.Item label="角色">
            {currentAccount.role}
          </Descriptions.Item>
        </Descriptions>

        <Form
          form={form}
          layout="vertical"
          className={styles.form}
          style={{ maxWidth: 600 }}
        >
          <Form.Item
            name="newPassword"
            label="新密码"
            rules={[
              { required: true, message: "请输入新密码" },
              { min: 6, max: 20, message: "密码长度为6-20个字符" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入新密码"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="确认新密码"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "请确认新密码" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("两次输入的密码不一致"));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请再次输入新密码"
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
                保存
              </Button>
              <Button icon={<RollbackOutlined />} onClick={handleReset}>
                重置
              </Button>
              <Button onClick={onBack}>返回列表</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AccountPasswordPage;
