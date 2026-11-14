// ===== Step 2. 서버에서 상품 데이터 읽기 =====
// 이 코드는 서버(내 컴퓨터의 Next.js, 배포하면 Vercel)에서만 실행돼요.
// 서버는 브라우저와 달리 프로젝트 안의 파일을 직접 읽을 수 있어요.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function getProducts() {
  // process.cwd() = 프로젝트 폴더 위치 → 프로젝트폴더/data/products.json
  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const text = await readFile(filePath, 'utf8'); // 파일 내용을 글자로 읽기
  return JSON.parse(text); // 글자(JSON) → 배열로 바꾸기
}
