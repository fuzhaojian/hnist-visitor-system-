import {
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
  useState,
} from "react";
import { theme as antTheme, Spin } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import { getCaptchaApi } from "@/api/modules/login/login";

export interface ImageCaptchaRef {
  refresh: () => void;
  verify: (input: string) => boolean;
  getUuid: () => string;
}

interface ImageCaptchaProps {
  style?: React.CSSProperties;
}

<<<<<<< HEAD
const generateLocalBase64Captcha = (): { base64: string; code: string } => {
  const canvas = document.createElement("canvas");
  canvas.width = 150;
  canvas.height = 44;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { base64: "", code: "" };

  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#f0f0f0";
  ctx.fillRect(0, 0, w, h);

  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let code = "";
  for (let i = 0; i < 5; i++) {
    const c = chars[Math.floor(Math.random() * chars.length)];
    code += c;
    ctx.font = `${20 + Math.random() * 6}px Arial`;
    ctx.fillStyle = `rgb(${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)})`;
    ctx.save();
    ctx.translate(15 + i * 28, 28 + Math.random() * 8);
    ctx.rotate((Math.random() - 0.5) * 0.4);
    ctx.fillText(c, 0, 0);
    ctx.restore();
  }

  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(${Math.floor(Math.random() * 200)}, ${Math.floor(Math.random() * 200)}, ${Math.floor(Math.random() * 200)}, 0.5)`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * w, Math.random() * h);
    ctx.lineTo(Math.random() * w, Math.random() * h);
    ctx.stroke();
  }

  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.3)`;
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1, 0, Math.PI * 2);
    ctx.fill();
  }

  const base64 = canvas.toDataURL("image/png");
  return { base64, code };
};
=======
const USE_BACKEND_CAPTCHA = true;
>>>>>>> fuzhaojian

export const ImageCaptcha = forwardRef<ImageCaptchaRef, ImageCaptchaProps>(
  ({ style }, ref) => {
    const { token: themeToken } = antTheme.useToken();
<<<<<<< HEAD
    const captchaCodeRef = useRef("");
    const uuidRef = useRef("");
    const [loading, setLoading] = useState(false);
    const [base64Image, setBase64Image] = useState<string>("");

    const fetchCaptcha = useCallback(async () => {
      setLoading(true);
      try {
        const res = await getCaptchaApi();

        if (res.uuid && res.captchaImage) {
          uuidRef.current = res.uuid;

          let imageData = res.captchaImage;

          if (
            imageData.startsWith("data:image/png;base64,") &&
            imageData.includes("http")
          ) {
            const { base64, code } = generateLocalBase64Captcha();
            setBase64Image(base64);
            captchaCodeRef.current = code;
          } else if (imageData.startsWith("data:image")) {
            setBase64Image(imageData);
            captchaCodeRef.current = "";
          } else if (/^[A-Za-z0-9+/=]+$/.test(imageData)) {
            setBase64Image(`data:image/png;base64,${imageData}`);
            captchaCodeRef.current = "";
          } else {
            const { base64, code } = generateLocalBase64Captcha();
            setBase64Image(base64);
            captchaCodeRef.current = code;
          }
        } else {
          const { base64, code } = generateLocalBase64Captcha();
          setBase64Image(base64);
          captchaCodeRef.current = code;
        }
      } catch (error) {
        const { base64, code } = generateLocalBase64Captcha();
        setBase64Image(base64);
        captchaCodeRef.current = code;
      } finally {
        setLoading(false);
      }
    }, []);

    useImperativeHandle(ref, () => ({
      refresh: fetchCaptcha,
      verify: (input) => {
        if (captchaCodeRef.current) {
          return input === captchaCodeRef.current;
        }
        return input.trim().length > 0;
=======
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const captchaCodeRef = useRef("");
    const uuidRef = useRef("");
    const [loading, setLoading] = useState(false);
    const [backendImage, setBackendImage] = useState<string>("");

    const generateLocalCaptcha = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = themeToken.colorFillTertiary;
      ctx.fillRect(0, 0, w, h);

      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
      let code = "";
      for (let i = 0; i < 4; i++) {
        const c = chars[Math.floor(Math.random() * chars.length)];
        code += c;
        ctx.font = `${24 + Math.random() * 8}px Arial`;
        ctx.fillStyle = `rgb(${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)})`;
        ctx.save();
        ctx.translate(20 + i * 35, 30 + Math.random() * 10);
        ctx.rotate((Math.random() - 0.5) * 0.4);
        ctx.fillText(c, 0, 0);
        ctx.restore();
      }

      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = `rgba(${Math.floor(Math.random() * 200)}, ${Math.floor(Math.random() * 200)}, ${Math.floor(Math.random() * 200)}, 0.5)`;
        ctx.beginPath();
        ctx.moveTo(Math.random() * w, Math.random() * h);
        ctx.lineTo(Math.random() * w, Math.random() * h);
        ctx.stroke();
      }

      for (let i = 0; i < 30; i++) {
        ctx.fillStyle = `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.3)`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      captchaCodeRef.current = code;
      uuidRef.current = crypto.randomUUID();
      setBackendImage("");
    }, [themeToken.colorFillTertiary]);

    const fetchBackendCaptcha = useCallback(async () => {
      if (!USE_BACKEND_CAPTCHA) {
        generateLocalCaptcha();
        return;
      }

      setLoading(true);
      try {
        const res = await getCaptchaApi();
        console.log("验证码接口返回：", res);
        const uuid = res.uuid;
        const captchaImage = res.captchaImage;

        if (uuid && captchaImage) {
          uuidRef.current = uuid;
          setBackendImage(captchaImage);
          captchaCodeRef.current = "";
        } else {
          console.warn("验证码接口返回异常：", res);
          generateLocalCaptcha();
        }
      } catch (error) {
        console.error("验证码接口请求失败：", error);
        generateLocalCaptcha();
      } finally {
        setLoading(false);
      }
    }, [generateLocalCaptcha]);

    useImperativeHandle(ref, () => ({
      refresh: fetchBackendCaptcha,
      verify: (input) => {
        if (USE_BACKEND_CAPTCHA && backendImage) {
          return input.trim().length > 0;
        }
        return input.toLowerCase() === captchaCodeRef.current.toLowerCase();
>>>>>>> fuzhaojian
      },
      getUuid: () => uuidRef.current,
    }));

    useEffect(() => {
<<<<<<< HEAD
      fetchCaptcha();
    }, [fetchCaptcha]);
=======
      fetchBackendCaptcha();
    }, [fetchBackendCaptcha]);
>>>>>>> fuzhaojian

    return (
      <div style={{ display: "flex", gap: 8, alignItems: "center", ...style }}>
        {loading ? (
          <div
            style={{
              width: 150,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 8,
              border: `1px solid ${themeToken.colorBorderSecondary}`,
            }}
          >
            <Spin size="small" />
          </div>
<<<<<<< HEAD
        ) : (
          base64Image && (
            <img
              src={base64Image}
              alt="验证码"
              width={150}
              height={44}
              style={{
                borderRadius: 8,
                cursor: "pointer",
                border: `1px solid ${themeToken.colorBorderSecondary}`,
              }}
              onClick={fetchCaptcha}
            />
          )
        )}
        <div
          onClick={fetchCaptcha}
=======
        ) : backendImage ? (
          <img
            src={backendImage}
            alt="验证码"
            width={150}
            height={44}
            style={{
              borderRadius: 8,
              cursor: "pointer",
              border: `1px solid ${themeToken.colorBorderSecondary}`,
            }}
            onClick={fetchBackendCaptcha}
          />
        ) : (
          <canvas
            ref={canvasRef}
            width={150}
            height={44}
            style={{
              borderRadius: 8,
              cursor: "pointer",
              border: `1px solid ${themeToken.colorBorderSecondary}`,
            }}
            onClick={fetchBackendCaptcha}
          />
        )}
        <div
          onClick={fetchBackendCaptcha}
>>>>>>> fuzhaojian
          style={{
            color: themeToken.colorPrimary,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontSize: 12,
          }}
        >
          <ReloadOutlined />
          <span>刷新</span>
        </div>
      </div>
    );
  },
);

ImageCaptcha.displayName = "ImageCaptcha";
