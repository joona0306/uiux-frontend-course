// Day 04 도전 과제 — 상품 카드 앱의 "두뇌" 미리 만들기
// 이번엔 TODO가 없어요. 아래 요구사항을 보고 직접 설계해 보세요.
// Day 08 상품 카드 앱에서 버튼·검색창이 할 일을, 오늘은 함수로만 먼저 만들어 봐요.
//
// 1. 카테고리 이름을 받아 그 카테고리 상품만 담은 새 배열을 돌려주는 getProductsByCategory 함수
//    - '전체'를 받으면 모든 상품을 돌려주세요.
//    확인: getProductsByCategory('하의').length → 2
//          getProductsByCategory('전체').length → 8
//
// 2. 검색어를 받아 이름에 그 글자가 "들어 있는" 상품만 돌려주는 searchProducts 함수
//    확인: searchProducts('니트') 의 이름들 → ['오버핏 니트']
//          searchProducts('백') 의 이름들 → ['미니 크로스백', '캔버스 토트백']
//
// 3. 상품 배열과 id를 받아, 그 id 상품의 liked만 뒤집은 "새 배열"을 돌려주는 toggleLike 함수
//    - 원래 배열(products)은 바뀌면 안 돼요.
//    확인: toggleLike(products, 1)[0].liked → true,  products[0].liked → false
//
// 4. toggleLike를 두 번 써서 1번, 8번 상품에 좋아요를 누른 배열을 만들고,
//    좋아요(liked가 true)한 상품의 가격 합계를 '좋아요 상품 합계: 68,000원' 처럼 출력하세요.
//
// 힌트
// - 기본 과제(exercise.js)와 한 페이지에서 실행되므로 products, formatPrice를 그대로 쓸 수 있어요.
//   (같은 이름으로 다시 만들지 마세요.)
// - 1번: 삼항 연산자나 if로 '전체'일 때를 먼저 처리해요.
// - 2번: 문자열.includes('글자') 는 그 글자가 들어 있으면 true예요.
// - 3번: 수업 Step 16 (map + 전개 연산자)
// - 4번: filter로 고른 다음, for...of와 += 로 더하기 (Day 02 Step 9)
