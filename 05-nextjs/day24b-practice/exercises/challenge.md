# Next.js 실습 도전 과제 — 정렬과 검색어 탭 제목

이번엔 TODO 가 없어요. 기본 과제를 끝낸 검색 페이지에 기능을 더해 보세요.

## 요구사항
1. 검색 폼에 **정렬** 드롭다운(`기본 순` / `낮은 가격 순` / `높은 가격 순`)을 더해요. 제출하면 주소가 `/search?q=&category=전체&sort=low` 처럼 돼요.
2. 검색 결과가 그 순서대로 보여요. 주소를 복사해 새 탭에 붙여 넣어도 **같은 순서**예요. (주소가 기억하니까요!)
3. 브라우저 **탭 제목**이 검색어에 따라 바뀌어요. `셔츠` 로 검색하면 `"셔츠" 검색 | MY SHOP`, 검색어가 없으면 `검색 | MY SHOP`.

## 힌트
- 정렬 select 는 카테고리 select 와 같은 모양이에요. `name="sort"`, option 의 `value` 는 `default` / `low` / `high`.
- 정렬은 Day 16a(React 실습) Step 3과 똑같아요: `[...results].sort((a, b) => a.price - b.price)` — 복사부터!
- 탭 제목은 `export const metadata` 대신 `export async function generateMetadata(props: PageProps<'/search'>): Promise<Metadata>` 로 만들어요. 상세 페이지의 `generateMetadata` 와 같은 모양인데, `props.params` 대신 `props.searchParams` 를 받아요. 이것도 `await` 로 꺼내고, `Metadata` 는 `import type { Metadata } from 'next';` 로 가져와요. (주소 값은 `string` 또는 `string[]` 또는 `undefined` 라서, 정답 파일처럼 `typeof ... === 'string'` 으로 글자만 쓰도록 좁혀요.)
- 한 파일에 `metadata` 와 `generateMetadata` 를 **둘 다** 내보내지 않아요. 하나만!

정답 예시는 `solutions/components/SearchForm.tsx`, `solutions/app/search/page.tsx` 에 있어요.
