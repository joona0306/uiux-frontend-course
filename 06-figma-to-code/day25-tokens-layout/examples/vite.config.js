import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
// ===== Step 6. Tailwind 설치하기 =====
// plugins 배열에 tailwindcss()를 추가했어요.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
