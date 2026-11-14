# Day 31. 개발 2일차 — 필수 기능, 클릭하면 바뀌는 화면, 충돌 풀기

> 두 사람이 Figma의 같은 레이어를 동시에 고치면 누구 것을 남길지 정해야 하죠. Git의 **충돌(conflict)** 도 똑같아요.
> 충돌은 사고가 아니라 "어느 쪽을 남길지 사람이 정해 달라"는 **질문**입니다.

## 오늘의 목표
- [ ] 맡은 필수 기능을 PR로 올려 머지할 수 있다.
- [ ] 서버 컴포넌트(데이터 불러오기)와 클라이언트 컴포넌트(클릭·상태)를 나눠 거르기 기능을 만들 수 있다.
- [ ] 내 브랜치에서 `git merge main` 을 할 때 난 충돌을 VS Code에서 풀고 커밋할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 충돌 (Conflict) | 같은 파일의 같은 줄을 두 브랜치가 다르게 고쳐서 Git이 자동으로 합치지 못한 상태 |
| 충돌 표시 | `<<<<<<<`, `=======`, `>>>>>>>` 세 줄. 그 사이에 양쪽 내용이 들어 있다 |
| Current Change | 지금 내 브랜치 쪽 내용 (`<<<<<<< HEAD` 아래) |
| Incoming Change | 들어오는 쪽 내용. 여기서는 `main` 의 내용 |
| 클라이언트 컴포넌트 | 파일 맨 위에 `'use client'` 가 있는 컴포넌트. 클릭·입력·`useState` 를 쓸 수 있다 (Day 23) |

## 시간표
| 시간 | 할 일 |
|---|---|
| 09:00–09:10 | 스탠드업 |
| 09:10–09:25 | 강사 공지: 충돌 메시지 읽기 (Day 27 복습) |
| 09:25–12:00 | 필수 기능 개발 |
| 13:00–13:30 | 리뷰 시간 (오전 PR 리뷰·머지) |
| 13:30–16:00 | 필수 기능 개발, 충돌이 나면 2번 순서대로 |
| 16:00–16:30 | 리뷰 시간 |
| 16:30–17:00 | 강사 체크포인트 |
| 17:00–18:00 | 리뷰 반영, 보드·스탠드업 기록 정리 |

> 💡 **리뷰 시간**을 하루 두 번 정해 두면, "리뷰가 안 와서 기다리는" 시간이 줄어요. 리뷰 시간에는 개발을 멈추고 리뷰만 합니다.

## 팀이 할 일 체크리스트
- [ ] 스탠드업을 하고 기록했다
- [ ] 필수 기능의 절반 이상이 머지되었다
- [ ] 리뷰 시간 두 번을 지켰다 (리뷰 대기 PR이 하루를 넘기지 않음)
- [ ] 충돌이 났다면 팀원과 함께 풀고, 어떻게 풀었는지 PR 댓글에 한 줄 남겼다
- [ ] 보드가 실제 진행과 같다

---

## 1. 참고 코드 — 클릭하면 바뀌는 목록 (카테고리 거르기)

많은 팀의 필수·중요 기능이 "버튼을 누르면 목록이 걸러진다"예요. 스타터 기준 코드를 보여 줄게요. 팀 주제에 맞게 쓰려면 아래 **세 군데**를 바꿉니다(예: 주소가 `/places` 인 팀).

| 바꿀 곳 | 스타터 그대로 | 우리 팀 예 |
|---|---|---|
| ① 링크 주소 (`Card` 의 `href`) | `` `/items/${item.id}` `` | `` `/places/${item.id}` `` |
| ② `import` 경로 (페이지에서) | `'@/components/items/ItemList'`, `'@/data/items.json'` | `'@/components/places/PlaceList'`, `'@/data/places.json'` |
| ③ 파일 위치·이름 | `components/items/ItemList.js` | `components/places/PlaceList.js` (함수 이름도 `PlaceList`) |

`categories` 의 이름도 팀 데이터의 `category` 값과 똑같이 바꾸세요.

**원칙**: 데이터는 **페이지(서버 컴포넌트)** 에서 불러와 props로 넘기고, 클릭으로 바뀌는 부분만 **클라이언트 컴포넌트**가 맡습니다. (Day 23)

### Step 1. 클라이언트 컴포넌트 만들기
`components/items/ItemList.js` 파일을 새로 만들고 아래를 칩니다.

```js
'use client';

import { useState } from 'react';
import Card from '@/components/Card';

// 버튼에 보일 카테고리 목록. '전체'는 거르지 않는다는 뜻이에요.
const categories = ['전체', '산책', '카페', '행사', '전시'];
```

| 코드 | 뜻 |
|---|---|
| `'use client';` | 이 파일은 브라우저에서 동작하는 컴포넌트. **반드시 파일 맨 첫 줄** |
| `categories` | 데이터의 `category` 값과 **글자까지 똑같이** 적어야 걸러져요 |

### Step 2. 상태와 거르기
같은 파일 맨 아래에 이어서 칩니다.

```js
export default function ItemList({ items }) {
  // 지금 선택된 카테고리 (처음에는 '전체')
  const [selected, setSelected] = useState('전체');

  // 선택에 따라 보여 줄 목록을 그때그때 계산합니다.
  const visibleItems =
    selected === '전체' ? items : items.filter((item) => item.category === selected);
```

| 코드 | 뜻 |
|---|---|
| `useState('전체')` | 선택된 카테고리를 기억하는 상태 (Day 13) |
| `items.filter(...)` | 조건에 맞는 것만 남긴 새 배열 (Day 04). 원래 `items` 는 바뀌지 않아요 |

### Step 3. 버튼과 카드 그리기
`visibleItems` 줄 바로 아래에 이어서 칩니다. (함수의 닫는 `}` 까지)

```js
  return (
    <div>
      <div className="mb-lg flex flex-wrap gap-sm">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            className={
              selected === category
                ? 'rounded-full bg-primary px-md py-sm text-label text-on-primary'
                : 'rounded-full border border-border bg-surface px-md py-sm text-label text-text-muted'
            }
          >
            {category}
          </button>
        ))}
      </div>
```

이어서 같은 `return` 안, 위 `</div>` 바로 아래에 칩니다.

```js
      {visibleItems.length === 0 && <p className="text-body text-text-muted">해당하는 항목이 없어요.</p>}

      <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <Card
              href={`/items/${item.id}`}
              image={item.image}
              title={item.title}
              description={item.summary}
              tag={item.category}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Step 4. 페이지에서 쓰기
`app/items/page.js` 를 아래처럼 바꿉니다. 원래 있던 `<ul> … </ul>` 부분이 `<ItemList items={items} />` 한 줄로 바뀌어요.

```js
import ItemList from '@/components/items/ItemList';
import items from '@/data/items.json';

export const metadata = {
  title: '목록 | 팀 프로젝트',
};

// 데이터는 여기(서버 컴포넌트)에서 불러와 props 로 넘기고,
// 버튼 클릭처럼 상태가 바뀌는 부분만 ItemList(클라이언트 컴포넌트)가 맡습니다.
export default function ItemsPage() {
  return (
    <section>
      <h1 className="mb-lg text-heading font-bold">목록</h1>
      <ItemList items={items} />
    </section>
  );
}
```

### 🔍 결과 확인
http://localhost:3000/items 에서 버튼 5개가 보이고, **카페** 를 누르면 카페 카드 2장만, **전시** 를 누르면 1장만 남습니다. 누른 버튼만 `primary` 색으로 칠해져요.

### 🤔 예상해 보기
`categories` 에 `'공연'` 을 추가하고 눌러 보면 어떻게 될까요? 먼저 적어 보고 확인하세요.
<details><summary>정답 보기</summary>

예시 데이터에 `공연` 카테고리가 없어서 카드가 0장 → "해당하는 항목이 없어요." 문구가 보여요. 빈 결과 화면도 시안에 있어야 하는 이유입니다.
</details>

### 💥 일부러 틀려 보기
`ItemList.js` 맨 위의 `'use client';` 줄을 지우고 저장해 보세요. 화면(또는 `npm run build`)에 이런 오류가 나옵니다.

```
Error: You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.
```

"`useState` 는 클라이언트 컴포넌트에서만 쓸 수 있으니 `"use client"` 를 붙이세요"라는 뜻이에요. 오류 위쪽의 `./components/items/ItemList.js:2:10` 이 문제 난 파일과 줄 위치입니다. 확인했으면 다시 맨 첫 줄에 `'use client';` 를 넣어 두세요.

### 🔧 바꿔보기
- 검색창을 더하고 싶다면: `const [keyword, setKeyword] = useState('');` 를 만들고, `<input value={keyword} onChange={(event) => setKeyword(event.target.value)} />` 를 버튼 위에 둔 뒤, `visibleItems` 를 한 번 더 `.filter((item) => item.title.includes(keyword))` 로 거르면 됩니다. (Day 15 제어 컴포넌트)

## 2. 충돌 풀기

### 언제 나나요?
PR을 올리기 전 내 브랜치에서 `git merge main` 을 했는데 (Day 30 흐름 ④), 그사이 다른 사람이 **같은 파일의 같은 줄**을 고쳐 머지했을 때.

```
Auto-merging components/Header.js
CONFLICT (content): Merge conflict in components/Header.js
Automatic merge failed; fix conflicts and then commit the result.
```

- `CONFLICT ... in components/Header.js` → 충돌이 난 파일 이름
- `fix conflicts and then commit the result` → "충돌을 고친 다음 커밋하세요"

### 순서
1. **당황하지 말고** VS Code 왼쪽 **Source Control**(소스 제어) 아이콘을 누릅니다. **Merge Changes** 아래에 충돌 파일이 보여요.
2. 파일을 열면 이런 부분이 있어요.

```
<<<<<<< HEAD
  { href: '/places', label: '장소' },
=======
  { href: '/places', label: '카페 찾기' },
  { href: '/about', label: '소개' },
>>>>>>> main
```

| 부분 | 뜻 |
|---|---|
| `<<<<<<< HEAD` 부터 `=======` 까지 | 내 브랜치의 내용 (Current Change) |
| `=======` 부터 `>>>>>>>` 까지 | `main` 에서 들어온 내용 (Incoming Change) |

3. 위에 뜨는 버튼 중 하나를 누르거나, 직접 고칩니다.
   - **Accept Current Change** — 내 것만 남기기 (⚠️ 팀원의 변경이 사라질 수 있어요. Day 27에서 본 가장 흔한 사고)
   - **Accept Incoming Change** — `main` 것만 남기기
   - **Accept Both Changes** — 둘 다 남기기 (그다음 중복을 직접 정리)
   - 어느 쪽이 맞는지 모르겠으면 **그 줄을 고친 팀원에게 물어봅니다.** 혼자 남의 코드를 지우지 않아요.
4. `<<<<<<<`, `=======`, `>>>>>>>` 표시가 **하나도 남지 않았는지** 확인하고 저장합니다. (`Ctrl + Shift + F` 로 `<<<<<<<` 검색)
5. `npm run dev` 로 화면이 정상인지 확인한 뒤 커밋합니다.

```bash
git add components/Header.js
git commit -m "fix: main 반영하며 헤더 메뉴 충돌 해결"
git push
```

> 💡 충돌을 줄이는 법: **공통 파일 주인 규칙** 지키기, PR을 작게 자주 머지하기, 작업 시작 전에는 최신 `main` 에서 브랜치 만들기, PR 직전에는 `git merge main`. 자세한 그림은 Day 27 7절(Step 13).

---

## 산출물
- 필수 기능 PR (팀 필수 기능의 절반 이상 머지)
- 리뷰 댓글 (1인 2개 이상 권장)
- 스탠드업 기록 (Day 31)

## 강사 체크포인트
- **13:00 / 16:00 리뷰 시간**이 실제로 지켜지는지 순회하며 확인
- **16:30**
  - 기능 명세의 필수 기능 중 머지된 비율 (보드의 Done 카드 수로 확인) — 50% 미만이면 내일 중간 점검 전에 무엇을 줄일지 팀장과 미리 이야기
  - 리뷰 댓글이 "LGTM", "👍" 만 있는 PR이 많은가? → 체크리스트의 "좋은 댓글 쓰는 법"을 팀에 다시 안내
  - 충돌을 혼자 못 풀고 멈춘 사람이 있는가?

## 자주 생기는 문제와 해결
| 증상 | 원인 | 해결 |
|---|---|---|
| ``You're importing a module that depends on `useState` into a React Server Component module.`` | `'use client'` 없이 `useState` 사용 | 파일 맨 첫 줄에 `'use client';` |
| 버튼을 눌러도 카드가 안 걸러짐 | `categories` 이름과 데이터 `category` 값이 다름 (띄어쓰기·오타) | 데이터 파일과 글자를 맞추기 |
| 화면에 `<<<<<<< HEAD` 글자가 보이거나 빌드 오류 | 충돌 표시를 지우지 않고 저장 | `<<<<<<<` 검색해 남은 표시 정리 |
| `error: You have not concluded your merge (MERGE_HEAD exists).` | 충돌을 푼 뒤 커밋을 안 함 | `git add 파일` → `git commit` |
| 충돌을 풀다가 엉망이 됨 | — | 합치기 전 상태로 돌아가기: `git merge --abort`. 그 뒤 팀원과 함께 다시 `git merge main` |
| `Warning: Each child in a list should have a unique "key" prop.` (콘솔) | `map` 결과에 `key` 없음 | 가장 바깥 요소에 `key={item.id}` |
| PR이 3개 이상 리뷰를 기다림 | 모두 개발만 함 | 리뷰 시간을 지키고, 팀장이 리뷰어를 나눠 지정 |

## 오늘 작업 커밋하기
기능은 PR로 머지합니다. 스탠드업 기록은 진행자가:

```bash
git switch main
git pull
git switch -c docs/standup-day31
git add docs/standup-log.md
git commit -m "docs: Day 31 스탠드업 기록"
git push -u origin docs/standup-day31
```
PR → 머지. 끝나지 않은 내 기능 브랜치는 **푸시까지** 해 두세요.

## 다음 시간 예고
내일 오후에는 **중간 점검**이 있어요. 팀별 10분(시연 5분 + 피드백 5분) 동안 지금까지 머지된 화면을 강사에게 보여 주고, 남은 이틀 동안 무엇을 할지 **범위를 다시 정합니다.** 내일 오전까지 필수 기능을 최대한 머지해 두세요.
