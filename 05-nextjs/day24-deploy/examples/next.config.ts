// ===== Step 5. 배포 전 점검하기 =====
// 코드를 고치는 단계가 아니에요. 터미널에서 npm run build → npm run lint 를 통과하는지 확인해요.
// Vercel 도 이 설정 파일과 package.json 의 "build" 명령을 그대로 써서 빌드해요. (build 는 타입 검사도 해요)
// 사진은 public/images/ 에 있는 내 파일이라서 이미지 설정(remotePatterns)이 필요 없어요.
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
