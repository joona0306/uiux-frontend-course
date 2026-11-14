import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // create-next-app이 만들어 준 Tailwind 설정 (Turbopack이 CSS를 Tailwind로 처리)
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
