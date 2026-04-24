import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/renren-fast': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        // 不需要 rewrite，因为后端路径也是 /renren-fast 开头
      }
    }
  },
});
