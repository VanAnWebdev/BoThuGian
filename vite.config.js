import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 4 trang: landing (/), thực đơn (/thuc-don/), gọi món tại bàn (/order/?ban=N), quản lý (/admin/)
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        thucdon: 'thuc-don/index.html',
        order: 'order/index.html',
        admin: 'admin/index.html',
      },
    },
  },
})
