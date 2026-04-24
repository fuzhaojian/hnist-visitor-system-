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
        target: 'http://127.0.0.1:4523/m1/8117951-7875049-default',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/renren-fast/, ''),
      }
    }
  },
});
