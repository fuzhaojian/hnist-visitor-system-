import { useState, useRef } from "react";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import styles from "./index.module.scss";
import { ImageCaptcha, RegisterModal } from "./components";
import type { ImageCaptchaRef } from "./components/ImageCaptcha";
import { loginApi } from "@/api/login";

export default function Login() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [captchaCode, setCaptchaCode] = useState("");
  const [registerOpen, setRegisterOpen] = useState(false);
  const captchaRef = useRef<ImageCaptchaRef>(null);

  const handleLogin = async () => {
    try {
      const values = await form.validateFields();

      if (!captchaCode.trim()) {
        message.warning("请输入验证码");
        return;
      }

      setLoading(true);

      const uuid = captchaRef.current?.getUuid() || crypto.randomUUID();
      console.log("登录参数：", {
        username: values.username,
        uuid,
        captcha: captchaCode,
      });

      const res = await loginApi({
        username: values.username,
        password: values.password,
        uuid,
        captcha: captchaCode,
      });

      console.log("登录接口返回：", res);

      if (res.code === 0) {
        message.success("登录成功");
        localStorage.setItem("token", res.token);
        localStorage.setItem("userId", String(res.userId));
        localStorage.setItem("username", res.username);
        localStorage.setItem("userType", res.userType);

        const isAdmin = res.userType === "ADMIN";
        if (isAdmin) {
          navigate("/admin");
        } else {
          navigate("/apply");
        }
      } else {
        message.error(res.msg || "登录失败");
        captchaRef.current?.refresh();
        setCaptchaCode("");
      }
    } catch (error: any) {
      const errorMsg =
        error?.response?.data?.msg ||
        error?.message ||
        "登录请求失败，请稍后重试";
      message.error(errorMsg);
      captchaRef.current?.refresh();
      setCaptchaCode("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.logo} />

        <h2 className={styles.title}>河南科技学院</h2>
        <p className={styles.desc}>入校登记管理系统</p>

        <Form
          form={form}
          layout="vertical"
          size="large"
          className={styles.form}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>

          <Form.Item label="验证码" required>
            <div className={styles.captchaRow}>
              <Input
                value={captchaCode}
                onChange={(e) => setCaptchaCode(e.target.value)}
                placeholder="请输入验证码"
                maxLength={6}
              />
              <ImageCaptcha ref={captchaRef} />
            </div>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              block
              loading={loading}
              onClick={handleLogin}
              className={styles.loginBtn}
            >
              登 录
            </Button>
          </Form.Item>
        </Form>

        <div className={styles.registerBtnWrapper}>
          <Button type="link" onClick={() => setRegisterOpen(true)}>
            新用户？注册账号
          </Button>
        </div>
      </div>

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
