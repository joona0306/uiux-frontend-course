// src/data/products.ts — docs/shared/products.json 의 상품 8개를 그대로 붙여 넣고, 타입(Product[])만 붙였어요.
import type { Product } from '../types.ts';

export const products: Product[] = [
  { "id": 1, "name": "린넨 셔츠", "category": "상의", "price": 39000, "image": "/images/shirt.jpg", "liked": false },
  { "id": 2, "name": "오버핏 니트", "category": "상의", "price": 49000, "image": "/images/knit.jpg", "liked": false },
  { "id": 3, "name": "와이드 데님", "category": "하의", "price": 59000, "image": "/images/denim.jpg", "liked": false },
  { "id": 4, "name": "코튼 치노 팬츠", "category": "하의", "price": 45000, "image": "/images/chino.jpg", "liked": false },
  { "id": 5, "name": "캔버스 스니커즈", "category": "신발", "price": 59000, "image": "/images/sneakers.jpg", "liked": false },
  { "id": 6, "name": "레더 로퍼", "category": "신발", "price": 89000, "image": "/images/loafer.jpg", "liked": false },
  { "id": 7, "name": "미니 크로스백", "category": "가방", "price": 35000, "image": "/images/crossbag.jpg", "liked": false },
  { "id": 8, "name": "캔버스 토트백", "category": "가방", "price": 29000, "image": "/images/tote.jpg", "liked": false }
];
