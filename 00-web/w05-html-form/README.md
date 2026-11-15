# W05. 폼

> 📅 과정 5일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> 폼(form)은 가게 카운터에 놓인 **주문서 용지**예요. 칸마다 이름표가 붙어 있고(label), 손님이 채워서 내면(submit) 가게로 전달돼요.
> 오늘은 MY SHOP **문의하기** 주문서를 만들고, 칸 종류·필수 표시·묶음 제목까지 갖춘 폼을 완성합니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] `label` 과 입력칸을 `for` / `id` 로 연결하고, 내용에 맞는 `input` 종류를 고를 수 있다.
- [ ] `select`, `textarea`, 라디오·체크박스, `fieldset` / `legend` 로 폼을 만들 수 있다.
- [ ] `required`, `placeholder`, `autocomplete`, 버튼 `type` 을 알맞게 쓰고, 보낸 값이 `name` 으로 전달되는 것을 주소창에서 확인할 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 폼 `<form>` | 입력칸과 버튼을 묶은 **주문서 한 장**. 보내기 버튼을 누르면 안의 값이 한꺼번에 전달된다 |
| 입력칸 `<input>` | 한 줄짜리 입력칸. `type` 에 따라 글자·이메일·체크박스 등으로 바뀐다. 닫는 태그 없음 |
| `<label>` (레이블) | 입력칸의 **이름표**. "이름", "이메일" 같은 글자 |
| `for` / `id` | `label` 의 `for` 값과 입력칸의 `id` 값을 같게 쓰면 둘이 **연결**된다 |
| `name` (네임) 속성 | 보낼 때 값에 붙는 **꼬리표**. `name="email"` 이면 `email=입력한값` 으로 전달 |
| `value` (밸류) | 칸의 **값**. 선택 상자·라디오는 미리 정해 둔 값이 전달된다 |
| `placeholder` (플레이스홀더) | 빈칸에 흐리게 보이는 **예시 글자**. 입력하면 사라진다 |
| `required` (리콰이어드) | **꼭 채워야 하는 칸** 표시. 비어 있으면 보내지지 않는다 |
| `autocomplete` (오토컴플리트) | 브라우저가 저장해 둔 이름·이메일 등을 **자동으로 채워 주도록** 칸의 정체를 알려 주는 속성 |
| `<select>` / `<option>` | 펼쳐서 고르는 **선택 상자** / 그 안의 선택지 하나 |
| `<textarea>` (텍스트에어리어) | 여러 줄 입력칸 |
| 라디오 (radio) | 여러 개 중 **하나만** 고르는 동그라미 |
| 체크박스 (checkbox) | **여러 개**를 켜고 끌 수 있는 네모 |
| `<fieldset>` / `<legend>` | 관련 있는 칸들을 묶는 테두리 / 그 묶음의 제목 |
| 제출 (submit, 서브밋) | 폼을 보내는 것 |

---

## 준비하기

0. 강의 자료의 `00-web/w05-html-form/` 안에 `examples/`(완성본), `exercises/`(실습 파일)가 있어요.
1. 바탕화면(또는 수업 폴더)에 **`web-w05`** 폴더를 새로 만듭니다.
2. VS Code **File → Open Folder…** 로 `web-w05` 를 열고, **New File…** 로 `index.html` 을 만듭니다.
3. 문서 뼈대를 쓰고(`!` + `Tab` 후 `lang="ko"` 로), `<title>` 은 `문의하기 | MY SHOP` 으로 정합니다.
4. `<body>` 안에 아래 두 줄을 먼저 칩니다.

```html
  <h1>MY SHOP 문의하기</h1>
  <p>궁금한 점을 남겨 주시면 하루 안에 답변해 드려요.</p>
```

> ⚠️ 오늘 폼에 입력하는 값은 **보낸 뒤 주소창에 그대로 보여요.** 연습할 때 진짜 전화번호·비밀번호는 쓰지 마세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 폼과 label

### 개념 이해
Figma에서 입력 필드 컴포넌트를 그릴 때 보통 **라벨 + 입력 박스** 한 쌍으로 만들죠? HTML도 똑같이 `<label>` 과 `<input>` 이 한 쌍이에요. 둘을 `for` 와 `id` 로 **묶어 줘야** 진짜 한 쌍이 돼요.

```
<label for="contact-name">이름</label>     ← for 값
<input id="contact-name" …>                ← id 값   (둘이 같아야 연결!)
```

### ✍️ 따라 치기 — Step 1. 폼과 첫 입력칸 만들기
`</body>` 바로 위에 칩니다. (앞으로 따로 말이 없으면 **`<button type="submit">` 줄 바로 위**에 이어서 칩니다.)

```html
  <form>
    <div>
      <label for="contact-name">이름</label>
      <input type="text" id="contact-name" name="name" autocomplete="name">
    </div>
    <button type="submit">문의 보내기</button>
  </form>
```

### 🔍 결과 확인
`이름` 글자 옆에 **네모 입력칸**이 하나, 그 아래에 `문의 보내기` 버튼이 보여요.
1. 입력칸이 아니라 **`이름` 글자를 클릭**해 보세요. 입력칸 안에 깜빡이는 커서가 생겨요. label이 연결됐다는 증거예요.
2. 입력칸에 `민지` 를 치고 **문의 보내기** 를 누르세요. 화면은 새로고침되고 칸은 비지만, **주소창 끝**이 이렇게 바뀌어요.
   ```
   …/index.html?name=%EB%AF%BC%EC%A7%80
   ```
   `?` 뒤가 보낸 내용이에요. `name=` 은 `name` 속성 꼬리표, `%EB%AF%BC%EC%A7%80` 는 `민지` 를 주소용 글자로 바꾼 모양이에요.
   주소창에는 읽기 좋게 `?name=민지` 처럼 **한글로 보일 수도** 있어요. 주소를 복사해 메모장에 붙여 넣으면 `%EB…` 모양이 보여요. 둘은 같은 주소예요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<form>` | 주문서 한 장. 원래 `action="받을 주소"` 를 쓰는데, 오늘은 받아 줄 서버가 없어서 빼요. 그러면 **지금 페이지 주소**로 보내져요 |
| `<div>` | 이름표+입력칸 한 쌍을 한 줄로 묶는 상자 (W04의 뜻 없는 묶음) |
| `<label for="contact-name">` | 이름표. `for` 에 연결할 입력칸의 `id` 를 써요 |
| `type="text"` | 한 줄 글자 입력칸 |
| `id="contact-name"` | 입력칸의 고유 이름. label과 연결용 |
| `name="name"` | 보낼 때 붙는 꼬리표. **`name` 이 없으면 그 칸은 보내지지 않아요** |
| `autocomplete="name"` | "이 칸은 사람 이름이에요" → 브라우저가 저장된 이름을 추천해 줄 수 있어요 |
| `<button type="submit">` | 폼을 **보내는** 버튼 |

### 💡 왜 label을 연결할까?
- 화면 낭독기가 입력칸에 들어가면 "이름, 입력칸" 처럼 **이름표를 함께 읽어 줘요.** 연결이 없으면 그냥 "입력칸"이라서 무엇을 쓸지 몰라요.
- 글자를 눌러도 칸이 선택돼서 **누를 곳이 넓어져요.** 손가락으로 누르는 휴대폰에서 특히 편해요. (체크박스처럼 작은 칸에서 효과가 커요.)

---

## 2. 입력칸 종류

### 개념 이해
`<input>` 은 `type` 만 바꾸면 다른 칸이 돼요. 휴대폰에서는 `type` 에 맞는 **키보드**가 올라와요.

| `type` | 쓰임 | 특징 |
|---|---|---|
| `text` | 이름, 주소 등 일반 글자 | 기본값 |
| `email` | 이메일 | 보낼 때 `@` 가 있는지 검사. 휴대폰에서 `@` 가 있는 키보드 |
| `tel` | 전화번호 | 휴대폰에서 숫자 키패드. 형식 검사는 안 함 |
| `password` | 비밀번호 | 입력한 글자가 ●●● 로 가려짐 |
| `number` | 수량 등 숫자 | 위아래 화살표로 숫자 조절 |
| `date` | 날짜 | 달력에서 고르기 |
| `search` | 검색어 | 검색창 |
| `checkbox` / `radio` | 켜기·끄기 / 하나 고르기 | 4절에서 |

### ✍️ 따라 치기 — Step 2. 입력칸 종류 고르기
Step 1에서 친 이름 `</div>` **아래**, `<button type="submit">` **위**에 칩니다.

```html
    <div>
      <label for="contact-email">이메일</label>
      <input type="email" id="contact-email" name="email" autocomplete="email">
    </div>
    <div>
      <label for="contact-phone">휴대폰 번호 (선택)</label>
      <input type="tel" id="contact-phone" name="phone" autocomplete="tel">
    </div>
```

### 🤔 예상해 보기
이메일 칸에 `minji` (골뱅이 없이)를 쓰고 **문의 보내기** 를 누르면 어떻게 될까요? 휴대폰 칸에 `abc` 를 쓰면요?

### 🔍 결과 확인
- 이메일 칸: 폼이 **보내지지 않고**, 칸 아래에 `이메일 주소에 '@'를 포함해 주세요. 'minji'에 '@'가 없습니다.` 같은 말풍선이 떠요. (브라우저·언어 설정에 따라 문구가 달라요)
- 휴대폰 칸: `abc` 도 그냥 보내져요. `tel` 은 **키패드만 바꿔 주고 검사는 안 해요.** 나라마다 번호 모양이 달라서예요. (형식 검사는 JS 폼 검사 회차에서 직접 만들어요)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `type="email"` + `autocomplete="email"` | 이메일 칸 + "저장된 이메일을 추천해도 돼요" |
| `type="tel"` + `autocomplete="tel"` | 전화번호 칸 + "저장된 전화번호를 추천해도 돼요" |
| `id` 는 칸마다 다르게 | `contact-email`, `contact-phone` — `id` 는 페이지에 하나뿐이어야 해요(W04) |

---

## 3. 필수 칸과 예시 글자

### 개념 이해
| 속성 | 하는 일 | 주의 |
|---|---|---|
| `required` | 비어 있으면 보내지 않고 알려 줌 | `required="required"` 라고 써도 되지만, 보통 이름만 써요 |
| `placeholder` | 빈칸에 흐린 **예시** 글자 | 입력하면 사라지니까 **label 대신 쓰면 안 돼요** |

### ✍️ 따라 치기 — Step 3. 꼭 써야 하는 칸과 안내 글자
새 줄을 만들지 말고, **이미 친 입력칸 세 개를 고칩니다.** `>` 바로 앞에 속성을 끼워 넣으세요.

이름 칸 (Step 1) — 끝에 `required` 추가:
```html
      <input type="text" id="contact-name" name="name" autocomplete="name" required>
```
이메일 칸 (Step 2) — `placeholder` 와 `required` 추가:
```html
      <input type="email" id="contact-email" name="email" autocomplete="email" placeholder="예: minji@example.com" required>
```
휴대폰 칸 (Step 2) — `placeholder` 만 추가 (선택 칸이라 `required` 없음):
```html
      <input type="tel" id="contact-phone" name="phone" autocomplete="tel" placeholder="예: 010-1234-5678">
```

### 🔍 결과 확인
1. 이메일·휴대폰 칸에 흐린 예시 글자가 보여요. 칸을 클릭해서 한 글자라도 치면 사라져요.
2. **아무것도 쓰지 않고** `문의 보내기` 를 누르면, 이름 칸에 `이 입력란을 작성하세요.` 같은 말풍선이 뜨고 보내지지 않아요. (문구는 브라우저·언어에 따라 달라요)

### 💥 일부러 틀려 보기
이름 칸의 `<label for="contact-name">` 을 `<label for="contact-nmae">` 로 (m과 n 순서를 바꿔) 고치고 저장하세요.
- `이름` 글자를 클릭해도 이제 **칸이 선택되지 않아요.** 연결이 끊어졌어요.
- 화면 모양은 똑같고, 빨간 오류도 안 나와요. 그래서 폼을 만들면 **이름표를 하나씩 눌러 보는** 습관이 중요해요. (W04의 W3C 검사기에 올리면 `The value of the “for” attribute of the “label” element must be the ID of a non-hidden form control.` 처럼 알려 줘요.)

확인했으면 `contact-name` 으로 고쳐 두세요.

### 💡 왜 placeholder를 label 대신 쓰면 안 될까?
Figma 시안에서 칸 안에 "이메일" 이라고만 써 두는 디자인을 자주 보죠? 하지만 글자를 치는 순간 안내가 **사라져서**, 다 쓰고 나면 무슨 칸이었는지 알 수 없어요. 흐린 글자는 잘 안 보이기도 해요. 그래서 **이름표는 label, 예시는 placeholder** 로 나눠요.

---

## 4. 선택 상자·긴 글·고르기

### ✍️ 따라 치기 — Step 4. 선택 상자 만들기
`<button type="submit">` 바로 위에 이어서 칩니다.

```html
    <div>
      <label for="contact-topic">문의 종류</label>
      <select id="contact-topic" name="topic" required>
        <option value="">선택해 주세요</option>
        <option value="delivery">배송</option>
        <option value="return">교환·반품</option>
        <option value="product">상품</option>
        <option value="etc">기타</option>
      </select>
    </div>
```

### 🔍 결과 확인
`문의 종류` 옆에 `선택해 주세요` 가 보이는 상자가 생겨요. 누르면 배송 / 교환·반품 / 상품 / 기타 가 펼쳐져요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<select … required>` | 선택 상자. `required` 라서 "선택해 주세요"(빈 값)인 채로는 못 보내요 |
| `<option value="">선택해 주세요</option>` | 안내용 첫 칸. `value` 가 비어 있어서 "아직 안 골랐음"으로 처리돼요 |
| `<option value="delivery">배송</option>` | 화면에는 `배송`, 보낼 때는 `topic=delivery` (주소에 넣기 좋은 영어 값) |

### ✍️ 따라 치기 — Step 5. 긴 글 입력칸 만들기
`<button type="submit">` 바로 위에 이어서 칩니다.

```html
    <div>
      <label for="contact-message">문의 내용</label>
      <textarea id="contact-message" name="message" rows="5" required></textarea>
    </div>
```

### 🔍 결과 확인
여러 줄을 쓸 수 있는 큰 입력칸이 생겨요. `Enter` 로 줄을 바꿀 수 있고, 오른쪽 아래 모서리를 끌어 크기를 바꿀 수도 있어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<textarea>…</textarea>` | 여러 줄 입력칸. `<input>` 과 달리 **닫는 태그가 있어요** |
| `rows="5"` | 처음에 보이는 높이: 5줄 |
| `></textarea>` 사이를 붙여 쓰기 | 사이에 띄어쓰기나 줄바꿈이 있으면 그게 **처음 값**으로 들어가서 placeholder가 안 보이거나 빈칸 검사가 안 될 수 있어요 |

### 개념 이해 — 라디오와 체크박스
| | 라디오 (radio) | 체크박스 (checkbox) |
|---|---|---|
| 모양 | ○ 동그라미 | ☐ 네모 |
| 고르는 개수 | 같은 `name` 끼리 **하나만** | 각각 켜고 끄기 |
| 예 | 답변 받을 방법: 이메일 / 문자 | 개인정보 동의, 관심 있는 종류 여러 개 |

라디오 여러 개는 `<fieldset>` 으로 묶고 `<legend>` 로 **묶음 제목**을 달아요. 낭독기는 "답변 받을 방법, 이메일, 라디오 버튼" 처럼 묶음 제목까지 읽어 줘요.

### ✍️ 따라 치기 — Step 6. 라디오·체크박스와 묶음 제목
`<button type="submit">` 바로 위에 이어서 칩니다. 먼저 라디오 묶음이에요.

```html
    <fieldset>
      <legend>답변 받을 방법</legend>
      <input type="radio" id="reply-email" name="reply" value="email" checked>
      <label for="reply-email">이메일</label>
      <input type="radio" id="reply-sms" name="reply" value="sms">
      <label for="reply-sms">문자</label>
    </fieldset>
```

이어서 바로 아래에 동의 체크박스를 칩니다.

```html
    <div>
      <input type="checkbox" id="contact-agree" name="agree" required>
      <label for="contact-agree">개인정보 수집·이용에 동의해요 (필수)</label>
    </div>
```

### 🔍 결과 확인
- `답변 받을 방법` 제목이 걸린 **테두리 상자** 안에 ◉ 이메일 ○ 문자 가 보여요. `checked` 덕분에 이메일이 처음부터 골라져 있어요.
- `문자` 를 누르면 이메일은 **저절로 꺼져요.** 같은 `name="reply"` 라서 하나만 고를 수 있어요.
- 체크박스와 라디오는 **칸이 앞, 글자가 뒤**예요. 글자를 눌러도 켜지고 꺼져요(label 연결).

### 💥 일부러 틀려 보기
`문자` 라디오의 `name="reply"` 를 `name="reply2"` 로 바꾸고 저장해 보세요.
- 이제 이메일과 문자가 **둘 다** 켜져요. 브라우저는 `name` 이 같은 라디오끼리만 "한 묶음"으로 봐요. 이름표(`legend`) 글자가 아니라 **`name` 값**이 묶음을 정해요.

확인했으면 `name="reply"` 로 고쳐 두세요.

### 🔧 바꿔보기
- Step 6의 `<input type="radio" id="reply-email" name="reply" value="email" checked>` 에서 `checked` 를 지우고, `문자` 줄의 `value="sms"` 뒤에 `checked` 를 붙여 보세요. 예상 결과: 처음 열었을 때 **문자**가 골라져 있어요.
- Step 5의 `rows="5"` 를 `rows="10"` 으로 바꿔 보세요. 예상 결과: 문의 내용 칸이 두 배쯤 높아져요.

---

## 5. 버튼과 보내기

### 개념 이해
`<button>` 은 `type` 에 따라 하는 일이 달라요.

| `type` | 하는 일 | 쓰는 곳 |
|---|---|---|
| `submit` | 폼을 **보내요**. 폼 안에서 `type` 을 안 쓰면 이게 기본 | 보내기, 가입하기 |
| `reset` | 칸을 **처음 상태로** 되돌려요 | 다시 쓰기 (실수로 누르기 쉬워서 요즘은 잘 안 써요) |
| `button` | **아무 일도 안 해요.** JS로 동작을 붙일 때 | 좋아요 ♡, 카테고리 버튼 (JS 단원) |

> 💡 그래서 폼 안의 버튼은 **항상 `type` 을 적어요.** 안 적으면 보내기 버튼이 되어서, 단순히 누르려던 버튼이 폼을 보내 버리는 실수가 생겨요.

### ✍️ 따라 치기 — Step 7. 버튼 종류 정하기
Step 1에서 친 `<button type="submit">문의 보내기</button>` **바로 위**에 한 줄을 칩니다.

```html
    <button type="reset">다시 쓰기</button>                   <!-- ← 새로 추가 -->
    <button type="submit">문의 보내기</button>
  </form>
```

### 🔍 결과 확인
1. 칸 몇 개를 채운 뒤 `다시 쓰기` 를 누르면 전부 비워지고, 라디오는 처음처럼 **이메일**로 돌아가요.
2. 이제 모든 필수 칸을 채우고(이름 `민지`, 이메일 `minji@example.com`, 문의 종류 `배송`, 문의 내용 `언제 와요?`, 동의 체크) `문의 보내기` 를 누르세요.

### 🤔 예상해 보기
보낸 뒤 주소창 `?` 뒤에는 어떤 꼬리표(`name`)들이 어떤 순서로 붙을까요? 휴대폰 칸은 비워 뒀는데 나올까요? 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

```
?name=%EB%AF%BC%EC%A7%80&email=minji%40example.com&phone=&topic=delivery&message=%EC%96%B8%EC%A0%9C+%EC%99%80%EC%9A%94%3F&reply=email&agree=on
```
- **코드에 쓴 순서대로** `name=값` 이 `&` 로 이어져요.
- 빈 휴대폰 칸도 `phone=` (값 없음)으로 와요.
- `topic` 은 화면 글자 `배송` 이 아니라 `value` 인 `delivery` 로, 라디오도 `value` 인 `email` 로 와요.
- `@` 는 `%40`, 띄어쓰기는 `+`, `?` 는 `%3F` 처럼 주소용 글자로 바뀌어요. 주소창에는 한글·기호가 읽기 좋게 그대로 보일 수도 있는데, 주소를 복사해 붙여 넣으면 이 모양(`%EB…`)이 보여요. 체크박스는 `value` 를 안 쓰면 켰을 때 `on` 이 와요.
- `<button>` 에는 `name` 이 없어서 안 와요.
</details>

### 💡 실제 서비스에서는?
오늘은 받는 서버가 없어서 **주소창**에 값이 붙는 방식(GET, 겟)으로 확인만 했어요. 실제 회원가입·결제처럼 비밀번호나 개인정보를 보내는 폼은 `<form action="받을 주소" method="post">` 처럼 써서 주소창에 값이 보이지 않게 보내고, 서버가 받아서 처리해요. 보내기 전에 값을 검사하고 화면에 안내하는 일은 **JS 폼 검사** 회차에서 직접 만들어요.

---

## 실습 과제

### 기본 과제 — MY SHOP 회원가입 폼
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `index.html` 의 **TODO** 를 순서대로 채우세요. Live Server로 열고, 하나 채울 때마다 **이름표를 눌러 칸이 선택되는지** 확인하세요.
`<!-- TODO … -->` 줄은 지우지 말고, **그 아래 빈 줄에** 코드를 치세요.

할 일 요약:
1. 아이디 칸 (`text`, `autocomplete="username"`, 필수)
2. 비밀번호 칸 (`password`, `autocomplete="new-password"`, 필수)
3. 이메일 칸 (`email`, `autocomplete="email"`, 예시 글자, 필수)
4. 생년월일 칸 (`date`, 선택)
5. 관심 있는 종류 선택 상자 (상의·하의·신발·가방)
6. 알림 받기 체크박스 두 개(이메일·문자)를 `fieldset` / `legend` 로 묶기
7. 이용약관 동의 체크박스 (필수)
8. 가입하기 버튼 (`type="submit"`)

> ⚠️ 비밀번호 칸에 **진짜 비밀번호를 쓰지 마세요.** 오늘 폼은 보낸 값이 주소창에 그대로 보여요. 확인해 보면 왜 실제 서비스가 `method="post"` 를 쓰는지 알 수 있어요.

### 도전 과제 — MY SHOP 머리글에 검색창과 버튼 달기
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 의 안내를 읽고 직접 만들어 보세요. (힌트만 있어요!)
- W04에서 만든 MY SHOP 페이지(`web-w04/index.html` 또는 강의 자료 `w04-html-semantic/examples/index.html`)를 복사해 `exercises/` 에 `shop.html` 로 두고 시작해요. 그림 파일도 `images/` 에 함께 복사하세요.
- `<header class="header">` 안, `<h1>MY SHOP</h1>` 아래에 **검색 폼**: 이름표 `상품 검색`, 입력칸 `class="search"`, 예시 글자 `상품 이름 검색`, `검색` 버튼.
- `<h2>전체 상품</h2>` 바로 아래에 **카테고리 버튼 5개**(전체/상의/하의/신발/가방): `<nav class="filters">` 안에 `<button class="filter-btn" type="button">`. 첫 버튼(전체)에는 `class="filter-btn is-active"`. (페이지에 `nav` 가 두 개가 되니 `aria-label` 로 이름을 붙여 구분해 보세요.)
- 카드마다 `</div>` 아래에 **좋아요 버튼** `<button class="like-btn" type="button">♡</button>`. 그런데 ♡ 기호만 있으면 낭독기가 뭐라고 읽을까요? 힌트: 글자 없는 버튼에는 `aria-label="좋아요"` 로 이름을 붙여요.
- 이 클래스 이름들은 JS 단원(Day 08)에서 그대로 써요. 철자를 정확히!
- 참고: Day 08 앱에서는 검색창을 `form` 없이 `<input class="search">` 만 써요. 글자를 칠 때마다 JS가 바로 걸러 주니까, `Enter` 를 눌러 폼이 보내지며 페이지가 새로고침되는 일을 막으려는 거예요. 오늘은 폼을 배우는 날이라 `form` 으로 감쌌어요. 클래스 이름 `search` 는 같아요.

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 | 원인 | 해결 |
|---|---|---|
| 이름표 글자를 눌러도 칸이 선택되지 않음 | `label` 의 `for` 와 입력칸의 `id` 철자가 다름 | 두 값을 한 글자씩 비교 |
| 보낸 뒤 주소창에 어떤 칸의 값이 없음 | 그 칸에 `name` 이 없음 | 보낼 칸에는 모두 `name` |
| 라디오가 둘 다 켜짐 | 라디오끼리 `name` 이 다름 | 한 묶음은 같은 `name` |
| 아무것도 안 썼는데 보내짐 | `required` 빠짐, 또는 `select` 첫 `option` 에 `value=""` 가 없음 | 필수 칸에 `required`, 안내 option은 `value=""` |
| 보내기를 눌러도 안 보내지고 말풍선이 뜸 (`이 입력란을 작성하세요.` 등) | 정상이에요. 필수 칸이 비었거나 이메일 형식이 틀림 | 말풍선이 가리키는 칸 채우기 |
| textarea에 placeholder가 안 보이거나, 빈칸인데 필수 검사가 통과됨 | `<textarea>` 와 `</textarea>` 사이에 띄어쓰기·줄바꿈이 있음 | `<textarea …></textarea>` 처럼 붙여 쓰기 |
| 그냥 누르려던 버튼이 폼을 보내 버림 | 폼 안의 `<button>` 에 `type` 이 없어서 `submit` 으로 동작 | `type="button"` 명시 |
| 같은 `id` 를 두 칸에 씀 → 엉뚱한 칸이 선택됨 | `id` 중복 | 칸마다 다른 `id` |

## 오늘의 체크리스트
- [ ] `<label for="…">` 와 `<input id="…">` 를 같은 값으로 연결하고, 글자를 눌러 확인한다
- [ ] 보낼 칸에는 `name` 을 붙이고, 주소창 `?` 뒤에서 `name=값` 을 읽을 수 있다
- [ ] `text` · `email` · `tel` · `password` · `date` 중 알맞은 `type` 을 고른다
- [ ] `required` 는 필수 칸에, `placeholder` 는 **예시**로만 쓴다 (label 대신 X)
- [ ] `autocomplete` 에 `name`, `email`, `tel`, `username`, `new-password` 같은 값을 쓸 수 있다
- [ ] 라디오는 같은 `name` 으로 묶고, `fieldset` / `legend` 로 묶음 제목을 단다
- [ ] 폼 안의 버튼에는 항상 `type`(`submit` / `reset` / `button`)을 쓴다

## 다음 시간 예고
W01~W05로 MY SHOP의 **뼈대(HTML)** 가 다 섰어요. 머리글·메뉴·상품 카드·바닥글·검색창·문의 폼까지요. 그런데 아직 흑백 문서처럼 밋밋하죠?
다음 시간(W06)부터는 **CSS** 로 옷을 입혀요. 오늘까지 붙여 둔 `class` 이름표(`.header`, `.product-card` …)를 **선택자**로 불러서 색과 모양을 바꾸는 것부터 시작합니다.
