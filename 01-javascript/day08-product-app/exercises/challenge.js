// Day 08 도전 과제 — 정렬, 좋아요만 보기, 좋아요 개수 (challenge.html 을 Live Server 로 여세요)
// 이번엔 TODO가 없어요. 먼저 기본 과제를 끝낸 exercise.js 의 내용을 "전부" 이 파일에 복사해 붙여 넣고,
// 아래 기능을 하나씩 더해 보세요. challenge.html 에는 필요한 요소가 이미 들어 있어요.
//
// 1. 정렬: .sort-select 를 바꾸면(change 이벤트) 기본순 / 낮은 가격순 / 높은 가격순으로 보이기
//    힌트: 상태 변수 sortOrder 를 하나 더 만들어요 ('default' | 'low' | 'high'. select 의 value 로 읽어요)
//          getVisibleProducts 에서 filter 한 결과를 정렬해서 돌려주세요.
//          낮은 가격순: [...배열].sort((a, b) => a.price - b.price)
//          (sort 는 원래 배열을 바꿔 버려서, 전개 [...] 로 복사본을 만든 다음 정렬해요)
//          비교 함수 원리: a - b 가 음수면 a 를 앞에, 양수면 b 를 앞에 둬요 → a.price - b.price 는 싼 것이 앞(오름차순).
//                         높은 가격순은 b.price - a.price (반대로 빼기)
//
// 2. 좋아요만 보기: .liked-only-btn 을 누를 때마다 켜고/끄기. 켜져 있으면 liked 가 true 인 상품만 보이기
//    힌트: 상태 변수 showLikedOnly (true/false). 버튼 모양(is-active)도 render 에서 상태를 보고 바꾸기
//    주의: 이 버튼도 filter-btn 클래스라서 querySelectorAll('.filter-btn') 에 같이 잡혀요.
//          카테고리 버튼만 찾으려면 선택자를 'nav .filter-btn' 으로 바꾸세요.
//
// 3. 좋아요 개수: 헤더의 .like-total 에 '♥ 2' 처럼 좋아요한 상품 수 보이기
//    힌트: "보이는 상품"이 아니라 "전체 상품(products)" 중 liked 인 것을 세요. render 안에서 매번 계산.
//
// 규칙은 그대로예요: 이벤트 → 상태 바꾸기 → render()
