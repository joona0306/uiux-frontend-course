import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
// ===== Step 1. 프로젝트 만들고 설치하기 =====
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
