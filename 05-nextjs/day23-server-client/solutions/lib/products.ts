// ===== Step 2. 서버에서 상품 데이터 읽기 =====
// 이 코드는 서버(내 컴퓨터의 Next.js, 배포하면 Vercel)에서만 실행돼요.
// 서버는 브라우저와 달리 프로젝트 안의 파일을 직접 읽을 수 있어요.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Product } from '@/types';

// 돌려주는 값: 나중에(비동기로) 오는 상품 배열 → Promise<Product[]>
export async function getProducts(): Promise<Product[]> {
  // process.cwd() = 프로젝트 폴더 위치 → 프로젝트폴더/data/products.json
  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const text = await readFile(filePath, 'utf8'); // 파일 내용을 글자로 읽기
  // JSON.parse 는 무엇이 나올지 몰라요. ": Product[]" 는 "이 모양일 거예요" 라는 약속이지 검사가 아니에요.
  // (파일 내용이 이 모양과 다르면 TypeScript 도 알아채지 못해요)
  const products: Product[] = JSON.parse(text); // 글자(JSON) → 배열로 바꾸기
  return products;
}
