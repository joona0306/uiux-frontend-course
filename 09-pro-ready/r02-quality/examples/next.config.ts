import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // create-next-app 16.4가 만들어 준 Tailwind 연결 설정 — 지우지 마세요.
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  // 이미지는 public/images/ 에 넣고 '/images/파일이름.png' 로 쓰면 여기에 따로 설정할 것이 없어요.
};

export default nextConfig;
