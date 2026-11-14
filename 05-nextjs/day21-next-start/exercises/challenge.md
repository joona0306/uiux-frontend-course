# Day 21 도전 과제 — 나만의 404 페이지

없는 주소(예: `http://localhost:3000/hello`)로 가면 Next.js가 기본으로 만든
`404 This page could not be found.` 화면이 나와요. 이 화면을 **내 사이트 분위기에 맞게** 바꿔 보세요.

## 요구사항
1. 없는 주소로 가면 "페이지를 찾을 수 없어요" 같은 한국어 문구가 보인다.
2. 그 아래에 **홈으로 돌아가는 링크**가 있다.
3. 헤더와 푸터(레이아웃)는 그대로 보인다.

## 힌트
- 특별한 이름의 파일이 하나 더 있어요: `app/not-found.tsx`. `page.tsx`처럼 `export default` 컴포넌트를 하나 만들면 돼요.
- 링크는 오늘 배운 `Link`를 쓰세요.
- 공식 문서: https://nextjs.org/docs/app/api-reference/file-conventions/not-found

정답 예시는 `solutions/app/not-found.tsx`에 있어요. 먼저 스스로 해 본 다음 비교하세요.
