import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
        host: '0.0.0.0', // 监听所有地址
        port: 8080, // 设置端口号
        // open: true // 自动打开浏览器
  }
})
