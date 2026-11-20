# JS 폼 검사

> 📅 과정 77~78일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 85분 · 훈련생 실습 총 315분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 회원가입 폼에서 "이메일 모양이 아니에요" 같은 문구가 입력칸 바로 아래에 뜨는 것, 많이 보셨죠?
> 오늘은 **HTML이 기본으로 해 주는 검사**부터 확인하고, 그 결과를 JS로 읽어 **친절한 우리말 문구**로 보여 주는 회원가입 폼을 만들어요. Figma에서 입력칸 컴포넌트에 `State = Default | Error` 를 만들어 두듯, 오늘은 그 Error 상태를 **코드로 켜고 끄는** 날이에요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `required`, `type="email"`, `minlength`, `pattern`으로 HTML 기본 검사를 걸 수 있다.
- [ ] 제출을 막고(`preventDefault`), `validity`를 읽어 칸마다 오류 문구를 보여 줄 수 있다.
- [ ] `aria-describedby`·`aria-invalid`로 오류 문구를 입력칸과 이어, 화면 읽기 프로그램도 알 수 있게 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 폼 검사 (Form validation, 밸리데이션) | 제출하기 전에 "제대로 입력했나?"를 확인하는 것 |
| `required` (리콰이어드) | "꼭 입력해야 해요" HTML 속성 (W05) |
| `type="email"` | 이메일 **모양**(`@`가 있는 등)인지 브라우저가 검사해요 |
| `minlength` (민 렝스) | 최소 글자 수. `minlength="8"` → 8자 이상 |
| `pattern` (패턴) | 입력이 **이 모양**과 똑같아야 해요. 모양은 "정규 표현식"이라는 규칙 글자로 써요 |
| 정규 표현식 (Regular expression) | 글자 모양을 적는 규칙. 오늘은 `[0-9]`(숫자 하나), `{4}`(앞의 것 4번)만 써요 |
| `novalidate` (노밸리데이트) | `<form>`에 붙이면 브라우저가 **말풍선을 띄우고 제출을 막는 일**을 하지 않아요. 검사 결과는 여전히 JS로 읽을 수 있어요 |
| `validity` (밸리디티) | 입력칸이 가진 **검사 결과 꾸러미**. `valueMissing`(비었음), `typeMismatch`(모양 틀림) 등이 `true`/`false`로 들어 있어요 |
| `checkValidity()` | "이 폼(입력칸) 전부 맞아?" → `true`/`false` |
| `aria-describedby` (아리아 디스크라이브드바이) | "이 입력칸의 **설명**은 저 요소의 글자예요". 안내·오류 문구의 `id`를 적어요 |
| `aria-invalid` (아리아 인밸리드) | "이 칸은 **틀렸어요**" 표시. JS가 검사한 뒤에 붙여요 |
| `removeAttribute` | HTML 속성을 **지우기** (`setAttribute`의 반대) |
| `form.reset()` | 폼의 모든 칸을 **처음 상태**로 되돌리기 |
| `:user-invalid` | 사용자가 **만진 뒤에** 틀린 칸에만 맞는 CSS 선택자 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

1. `js-day06c` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day06c-form-validation/examples/`에서 **`style.css`만 복사**해 붙여 넣습니다. (입력칸, 오류 문구 빨간색, `aria-invalid` 모양이 미리 들어 있어요.)
3. `index.html`, `main.js` 두 파일을 새로 만듭니다.

```
js-day06c/
├─ index.html   ← 직접 침
├─ main.js      ← 직접 침
└─ style.css    ← 복사
```

> 오늘 HTML은 조금 길어요. 입력칸 하나하나가 **라벨 + 입력칸 + (안내) + 오류 자리** 네 줄 묶음이라, 묶음 단위로 끊어서 쳐요. JS는 따로 말이 없으면 **`main.js` 맨 아래에 이어서** 칩니다.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 폼 화면 만들기

> ⏱ [첫날 1~2교시] 강사 설명 총 14분 · 훈련생 실습 총 59분 (합계 73분)

### 개념 이해

⏱ 강사 설명 4분

입력칸 하나는 Figma의 **입력칸 컴포넌트** 하나와 같아요. 라벨, 입력 상자, 도움말, 오류 문구가 한 묶음이죠.

```
 div.field
 ├─ label        "이메일 *"
 ├─ input#signup-email  aria-describedby="signup-email-error"  ──┐ "내 설명은 저기 있어요"
 └─ p#signup-email-error  (평소엔 비어 있음 → 틀리면 문구) ◀─┘
```

`aria-describedby`로 입력칸과 오류 문구를 **이어 두면**, 화면 읽기 프로그램이 칸에 들어갈 때 라벨과 함께 그 문구도 읽어 줄 수 있어요. 눈으로는 "바로 아래 빨간 글씨"라서 알지만, 소리로 듣는 사용자에게는 이 연결이 필요해요.

### ✍️ 따라 치기 — Step 1. 페이지 뼈대 만들기

⏱ 훈련생 실습 23분

`index.html`에 칩니다. (`!` + Tab → `lang="ko"`로 고치고 안쪽만 쳐도 돼요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>JS 폼 검사 — 회원가입</title>
  <link rel="stylesheet" href="style.css">
</head>
```

이어서 본문 틀. 폼은 Step 2에서 `<h2>회원가입</h2>` 아래에 넣어요.

```html
<body>
  <header class="header">
    <h1>MY SHOP</h1>
  </header>
```

바로 아래에 이어서:

```html
  <main class="container">
    <section class="form-box">
      <h2>회원가입</h2>
      <p class="form-result" role="status"></p>
    </section>
  </main>

  <script src="main.js"></script>
</body>
</html>
```

| 코드 | 뜻 |
|---|---|
| `<p class="form-result" role="status">` | "가입을 환영해요!" 같은 결과 문구 자리. `role="status"`면 글자가 바뀔 때 화면 읽기 프로그램이 (하던 말을 마치고) 읽어 줘요 |

### ✍️ 따라 치기 — Step 2. 회원가입 폼 만들기

⏱ 훈련생 실습 36분

`index.html`의 `<h2>회원가입</h2>` **바로 아래**(`<p class="form-result" ...>` **위**)에 칩니다. 먼저 폼 시작과 아이디 칸. (W05 회원가입 실습과 같은 `id`·`name`을 써요: `signup-id`/`userId`, `signup-email`, `signup-password`, `signup-terms`/`terms`)

```html
      <form class="signup-form">
        <div class="field">
          <label for="signup-id">아이디 <span class="required-mark">*</span></label>
          <input id="signup-id" name="userId" type="text" autocomplete="username" required aria-describedby="signup-id-error">
          <p class="error" id="signup-id-error"></p>
        </div>
```

이어서 이메일 칸:

```html
        <div class="field">
          <label for="signup-email">이메일 <span class="required-mark">*</span></label>
          <input id="signup-email" name="email" type="email" autocomplete="email" required aria-describedby="signup-email-error">
          <p class="error" id="signup-email-error"></p>
        </div>
```

이어서 비밀번호 칸. 이번엔 안내 문구(`signup-password-hint`)도 있어서, `aria-describedby`에 `id`를 **두 개**(띄어쓰기로 구분) 적어요.

```html
        <div class="field">
          <label for="signup-password">비밀번호 <span class="required-mark">*</span></label>
          <input id="signup-password" name="password" type="password" autocomplete="new-password" required minlength="8" aria-describedby="signup-password-hint signup-password-error">
          <p class="hint" id="signup-password-hint">8자 이상</p>
          <p class="error" id="signup-password-error"></p>
        </div>
```

이어서 비밀번호 확인 칸:

```html
        <div class="field">
          <label for="signup-password-confirm">비밀번호 확인 <span class="required-mark">*</span></label>
          <input id="signup-password-confirm" name="passwordConfirm" type="password" autocomplete="new-password" required aria-describedby="signup-password-confirm-error">
          <p class="error" id="signup-password-confirm-error"></p>
        </div>
```

이어서 휴대폰 번호 칸(선택이라 `required`가 없어요):

```html
        <div class="field">
          <label for="signup-phone">휴대폰 번호 (선택)</label>
          <input id="signup-phone" name="phone" type="tel" autocomplete="tel" pattern="010-[0-9]{4}-[0-9]{4}" placeholder="010-1234-5678" aria-describedby="signup-phone-hint signup-phone-error">
          <p class="hint" id="signup-phone-hint">010-0000-0000 모양으로 입력해 주세요.</p>
          <p class="error" id="signup-phone-error"></p>
        </div>
```

마지막으로 약관 동의, 버튼, `</form>`:

```html
        <div class="field">
          <label class="check-label">
            <input id="signup-terms" name="terms" type="checkbox" required aria-describedby="signup-terms-error">
            이용약관에 동의해요 <span class="required-mark">*</span>
          </label>
          <p class="error" id="signup-terms-error"></p>
        </div>

        <button class="submit-btn" type="submit">가입하기</button>
      </form>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 10분

| 코드 | 뜻 |
|---|---|
| `<label for="signup-email">` ↔ `<input id="signup-email">` | 라벨과 입력칸 잇기(W05). 라벨을 눌러도 입력칸에 커서가 가요 |
| `required` | 비어 있으면 틀림 |
| `type="email"` | `@`가 없는 등 이메일 모양이 아니면 틀림 |
| `minlength="8"` | 8자보다 짧으면 틀림 |
| `pattern="010-[0-9]{4}-[0-9]{4}"` | `010-` + 숫자 4개 + `-` + 숫자 4개와 **전체가 똑같아야** 맞음. `[0-9]` = 숫자 하나, `{4}` = 앞의 것을 4번 |
| `autocomplete="email"` 등 | 브라우저 자동 완성에 "이 칸은 이메일이에요"라고 알려 줘요. `new-password`는 "새로 만드는 비밀번호" |
| `aria-describedby="signup-password-hint signup-password-error"` | 설명이 여러 개면 `id`를 띄어쓰기로 이어 적어요 |
| `<p class="error" id="...-error"></p>` | 오류 문구 자리. 지금은 **비어 있어서** 화면에 안 보여요(`style.css`의 `.error:empty`) |
| 오류 자리 `id` 규칙 | 모든 칸이 **"입력칸 id + `-error`"** 규칙을 지켜요. 이 규칙 덕분에 Step 5에서 함수 하나로 모든 칸을 처리해요 |

---

## 2. HTML 기본 검사 — JS 없이 먼저 해 보기

> ⏱ [첫날 2~3교시] 강사 설명 총 9분 · 훈련생 실습 총 7분 (합계 16분)

### 개념 이해

⏱ 강사 설명 3분

아직 JS는 한 줄도 없어요. 그런데 Step 2의 속성들만으로 브라우저는 **이미 검사를 하고 있어요.** 무엇을 해 주는지 먼저 확인해 봐요. (MDN "Client-side form validation" 문서의 내용을 직접 눌러 보는 거예요.)

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

아무것도 입력하지 않고 **가입하기**를 누르면 무슨 일이 일어날까요? Day 06 방명록처럼 페이지가 새로고침될까요?

### 🔍 결과 확인

⏱ 훈련생 실습 4분

Live Server로 열고 하나씩 해 보세요.
1. 빈칸 그대로 **가입하기** → 새로고침되지 **않고**, 아이디 칸 옆에 **브라우저 말풍선**이 떠요. 첫 번째 틀린 칸으로 커서도 옮겨 줘요. (말풍선 문구와 모양은 브라우저·언어 설정마다 달라요.)
2. 아이디만 쓰고 이메일에 `minji`(골뱅이 없이) → 가입하기 → 이메일 칸에 "이메일 모양" 말풍선.
3. 아이디·이메일(`minji@example.com`)·비밀번호(8자 이상)·비밀번호 확인을 **맞게 채운 다음**, 휴대폰 번호에 `01012345678`(하이픈 없이) → 모양이 다르다는 말풍선. (앞 칸이 틀려 있으면 말풍선이 그 칸에 먼저 떠요.) 휴대폰 칸은 **비워 두면** 통과예요(`required`가 없으니까요. MDN: 필수가 아닌 빈칸은 `pattern`이 있어도 틀림이 아니에요).
4. 틀린 칸에서 다른 칸으로 옮기면 그 칸 테두리가 **빨갛게** 바뀌어요. `style.css`의 `input:user-invalid`예요. "사용자가 만진 뒤에" 틀린 칸에만 붙어서, 페이지를 처음 열었을 때는 빨갛지 않아요. (MDN 호환성 표 기준 Chrome 119, Firefox 88, Safari 16.5부터 지원)

### 💡 그럼 JS는 왜 필요할까?

⏱ 강사 설명 6분

| HTML 기본 검사 | 아쉬운 점 |
|---|---|
| 말풍선 문구 | 브라우저마다 다르고, **디자인을 바꿀 수 없어요** (MDN) |
| 말풍선 위치 | 잠깐 떴다 사라져요. 오류가 여러 개여도 **한 번에 하나만** 보여요 |
| 검사 종류 | "비밀번호와 확인이 **같은지**"처럼 두 칸을 비교하는 검사는 못 해요 |

그래서 이렇게 나눠요. **검사는 HTML(브라우저)이, 보여 주기는 JS가.** 브라우저가 이미 잘하는 검사를 JS로 다시 만들 필요는 없어요.

> ⚠️ **화면 검사는 보안이 아니에요.** MDN도 "클라이언트(브라우저) 검사는 사용자가 쉽게 건너뛸 수 있으니, 서버에서도 반드시 다시 검사하라"고 안내해요. 화면 검사는 **사용자를 돕는** 일이고, 데이터를 지키는 건 서버의 일이에요.

---

## 3. JS 검사 — 우리 문구로 보여 주기

> ⏱ [첫날 3교시~둘째 날 1교시] 강사 설명 총 28분 · 훈련생 실습 총 97분 (합계 125분)

### ✍️ 따라 치기 — Step 3. 제출을 JS가 받기

⏱ 훈련생 실습 11분

먼저 `index.html`의 `<form class="signup-form">`을 `<form class="signup-form" novalidate>`로 고칩니다. 이제 브라우저 말풍선이 뜨지 않고, 틀려도 **제출이 일어나요**(그래서 JS가 받아야 해요).

이어서 `main.js`에 칩니다.

```js
const form = document.querySelector('.signup-form');
const formResult = document.querySelector('.form-result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('검사 결과:', form.checkValidity());
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 빈칸으로 **가입하기** → 말풍선은 안 뜨고, 콘솔에 `검사 결과: false`
- 모든 필수 칸을 맞게 채우고(비밀번호 8자 이상, 약관 체크) **가입하기** → `검사 결과: true`
- `novalidate`를 붙여도 **브라우저는 여전히 검사하고 있어요.** 결과를 말풍선으로 보여 주지 않을 뿐이에요(MDN).

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `novalidate` | 브라우저의 말풍선·제출 막기를 끄기. 검사 결과(`validity`)는 그대로 |
| `event.preventDefault()` | 새로고침 막기 (Day 06 Step 6) |
| `form.checkValidity()` | 폼 안의 모든 칸이 맞으면 `true` |

### ✍️ 따라 치기 — Step 4. 칸마다 오류 문구 정하는 함수 만들기

⏱ 훈련생 실습 17분

`main.js` 맨 아래에 이어서 칩니다. 입력칸 하나를 받아 **우리말 문구**를 돌려주는 함수예요. 문제가 없으면 빈 글자 `''`를 돌려줘요.

```js
function getErrorMessage(input) {
  if (input.validity.valueMissing) {
    return '필수 항목이에요.';
  }
  if (input.validity.typeMismatch) {
    return '이메일 모양이 아니에요. 예: minji@example.com';
  }
```

바로 아래에 이어서 함수를 마무리합니다.

```js
  if (input.validity.tooShort) {
    return '8자 이상 입력해 주세요.';
  }
  if (input.validity.patternMismatch) {
    return '010-1234-5678 모양으로 입력해 주세요.';
  }
  return '';
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| `validity.` 다음 이름 | `true`가 되는 때 | 오늘 어느 칸 |
|---|---|---|
| `valueMissing` | `required`인데 비었음 (체크박스는 체크 안 함) | 아이디, 이메일, 비밀번호, 확인, 약관 |
| `typeMismatch` | `type`(email 등) 모양이 아님 | 이메일 |
| `tooShort` | `minlength`보다 짧음 | 비밀번호 |
| `patternMismatch` | `pattern` 모양과 다름 | 휴대폰 |
| `valid` | 위의 문제가 하나도 없음 | 모두 |

- `return`을 만나면 함수는 **거기서 끝나요**(Day 03). 그래서 위에서부터 차례로 확인하다가 **처음 걸린 문구 하나만** 돌려줘요. 비어 있는 칸에 "모양이 틀려요"까지 말할 필요는 없으니까요.

> 📌 MDN에 따르면 `tooShort`는 **사용자가 직접 입력한** 값에서만 알려 줘요. 코드로 `input.value = 'abc'`처럼 넣은 값에는 `false`예요. 오늘처럼 사용자가 키보드로 치는 폼에서는 걱정하지 않아도 돼요.

### ✍️ 따라 치기 — Step 5. 오류를 화면에 보여 주는 함수 만들기

⏱ 훈련생 실습 13분

`main.js` 맨 아래에 이어서 칩니다.

```js
function showError(input, message) {
  const errorText = document.querySelector(`#${input.id}-error`);
  errorText.textContent = message;

  if (message === '') {
    input.removeAttribute('aria-invalid');
  } else {
    input.setAttribute('aria-invalid', 'true');
  }
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `` `#${input.id}-error` `` | 입력칸 `id`가 `signup-email`이면 → `'#signup-email-error'`. Step 2의 `id` 규칙 덕분에 **한 줄로** 모든 칸의 오류 자리를 찾아요 |
| `errorText.textContent = message` | 문구 넣기. 빈 글자면 `.error:empty`라서 자리도 안 차지해요 |
| `setAttribute('aria-invalid', 'true')` | "이 칸은 틀렸어요" 표시. `style.css`의 `input[aria-invalid="true"]`가 칸을 빨갛게 칠해요 |
| `removeAttribute('aria-invalid')` | 맞으면 그 표시를 **지우기** |

> 💡 MDN `aria-invalid` 문서는 "**검사를 한 결과로** JS가 붙이고, 사용자가 아직 쓰는 중인 빈 필수 칸에는 **제출하기 전에는** 붙이지 말라"고 안내해요. 그래서 처음 HTML에는 `aria-invalid`가 없고, 제출할 때(Step 6) 처음 붙여요.

### ✍️ 따라 치기 — Step 6. 제출할 때 모든 칸 검사하기

⏱ 훈련생 실습 21분

두 군데를 고칩니다.
1. Step 3의 `const formResult = ...` 줄 **바로 아래**에 두 줄 추가:
   ```js
   const inputs = form.querySelectorAll('input');
   const userIdInput = document.querySelector('#signup-id');
   ```
2. Step 3 리스너 안의 `console.log('검사 결과:', ...)` 줄을 **지우고**, 그 자리에 검사 코드를 칩니다.

먼저 모든 칸 검사:

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null; // ← 여기부터 새로 침
```

바로 아래에 이어서:

```js
  inputs.forEach((input) => {
    const message = getErrorMessage(input);
    showError(input, message);
    if (message !== '' && firstInvalid === null) {
      firstInvalid = input;
    }
  });
```

바로 아래에 이어서, 틀린 칸이 있을 때와 없을 때:

```js
  if (firstInvalid !== null) {
    formResult.textContent = '';
    firstInvalid.focus();
    return;
  }

  formResult.textContent = `${userIdInput.value}님, 가입을 환영해요!`;
  form.reset();
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

빈칸으로 **가입하기**를 누르면 오류 문구가 몇 개 보일까요? 휴대폰 번호 칸은요? 그리고 커서는 어느 칸에 있을까요?

### 🔍 결과 확인

⏱ 훈련생 실습 4분

- 빈칸으로 가입하기 → **다섯 칸**(아이디, 이메일, 비밀번호, 확인, 약관) 아래에 `필수 항목이에요.`가 한꺼번에 보이고, 그 칸들이 빨개져요. 휴대폰은 선택이라 오류가 없어요. 커서는 **아이디 칸**에 있어요.
- 아이디 `minji`, 이메일 `minji`, 비밀번호 `abc123` → 가입하기 → 오류 **네 개**: `이메일 모양이 아니에요. 예: minji@example.com`, `8자 이상 입력해 주세요.`, 확인 칸 `필수 항목이에요.`, 약관 `필수 항목이에요.`. 커서는 **이메일 칸**.
- 모두 맞게(비밀번호 8자 이상, 확인 칸도 채우고, 약관 체크) → `minji님, 가입을 환영해요!`, 칸은 모두 비워져요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `form.querySelectorAll('input')` | `document` 대신 **`form` 안에서만** 찾기. 다른 곳의 `input`은 빼고 이 폼의 칸만 |
| `let firstInvalid = null;` | "처음 틀린 칸"을 기억할 상자. 아직 없으니 `null` |
| `message !== '' && firstInvalid === null` | 이 칸이 틀렸고, **아직** 처음 틀린 칸을 못 정했으면 → 이 칸으로 |
| `firstInvalid.focus()` | 고쳐야 할 첫 칸으로 커서 옮기기. 오류 여러 개를 한 번에 보여 주되, **어디서부터** 고칠지 알려 줘요 |
| `return;` | 틀린 칸이 있으면 가입 처리(아래 줄)를 하지 않고 끝 |
| `form.reset()` | 모든 칸을 처음 상태로 (`<button type="reset">`을 누른 것과 같은 일) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

`index.html`의 `<p class="error" id="signup-email-error"></p>`에서 `id`를 `signup-email-eror`(r 하나 빠짐)로 고치고, 빈칸으로 **가입하기**를 눌러 보세요.

```
Uncaught TypeError: Cannot set properties of null (setting 'textContent')
```
- `showError`가 `'#signup-email-error'`를 찾았는데 그런 `id`가 없어서 `null`이 왔고, `null`에 `textContent`를 넣으려 했어요(Day 05에서 본 오류).
- 화면을 보면 **아이디 칸의 오류는 보이는데** 그 아래 칸들은 오류가 안 보여요. 아이디 칸을 검사한 뒤, 이메일 칸에서 오류가 나 `forEach`가 **멈췄기** 때문이에요. 실행 중 오류는 "그 줄부터 아래"를 멈춰요.
- 오류 줄 오른쪽의 `main.js:숫자`를 누르면 `showError` 안의 `errorText.textContent = message;` 줄로 가요. 그런데 **진짜 원인은 HTML의 `id` 오타**예요. 오류가 난 줄과 원인이 있는 곳이 다를 수 있어요.

다시 `signup-email-error`로 고쳐 두세요.

### ✍️ 따라 치기 — Step 7. 비밀번호 확인 — 같은지 검사하기

⏱ 훈련생 실습 12분

"두 칸이 같은지"는 HTML 속성으로 못 해요. JS로 직접 비교해요. 두 군데를 고칩니다.
1. Step 6에서 추가한 `const userIdInput = ...` 줄 **바로 아래**에 한 줄:
   ```js
   const passwordInput = document.querySelector('#signup-password');
   ```
2. Step 4 `getErrorMessage` 함수 안, 맨 끝 `return '';` **바로 위**에:

```js
  if (input.validity.patternMismatch) {
    return '010-1234-5678 모양으로 입력해 주세요.';
  }
  if (input.id === 'signup-password-confirm' && input.value !== passwordInput.value) { // ← 새로 추가
    return '비밀번호가 서로 달라요.';                                          // ←
  }                                                                            // ←
  return '';
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

비밀번호 `abcd1234`, 확인 `abcd123`(하나 덜) → 가입하기 → 확인 칸 아래에 `비밀번호가 서로 달라요.`

| 코드 | 뜻 |
|---|---|
| `input.id === 'signup-password-confirm'` | 확인 칸일 때만 |
| `input.value !== passwordInput.value` | 두 칸 글자가 **다르면** (`!==`, Day 01) |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- Step 4의 `'필수 항목이에요.'`를 `'이 칸을 채워 주세요.'`로 고쳐 보세요. 모든 필수 칸의 문구가 **한 번에** 바뀌어요. 문구를 한 곳에서 관리하는 장점이에요(Figma 텍스트 스타일처럼). 마음에 드는 쪽으로 남겨 두세요.
- `index.html` 비밀번호 칸의 `minlength="8"`을 `minlength="10"`으로 고치면? → 9자로 가입하기를 누르면 오류가 나는데, 문구는 여전히 `8자 이상 입력해 주세요.`예요. 숫자를 **두 곳**(HTML과 JS 문구)에 써 두면 이렇게 어긋나요. 확인했으면 `8`로 돌려 두세요. (더 해 보기: 문구를 `` `${input.minLength}자 이상 입력해 주세요.` ``로 바꾸면 HTML 값을 그대로 읽어 와요.)

---

## 4. 실시간 검사 — 고치는 순간 알려 주기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 18분 (합계 30분)

### 개념 이해

⏱ 강사 설명 6분

언제 오류를 보여 줄지도 디자인이에요.

| 방법 | 장점 | 단점 |
|---|---|---|
| 한 글자 칠 때마다 처음부터 검사 | 바로 알 수 있음 | 아직 **쓰는 중인데** 빨간 글씨가 떠서 다그치는 느낌 |
| 제출할 때만 검사 | 방해가 없음 | 고친 뒤에도 다시 제출하기 전까지 빨간 글씨가 남아 있음 |
| **오늘 방법**: 제출할 때 처음 검사 → 그 뒤로 **틀린 칸만** 칠 때마다 다시 검사 | 쓰는 중엔 조용하고, 고치는 순간 빨간 글씨가 사라짐 | 코드가 조금 더 |

### ✍️ 따라 치기 — Step 8. 고치는 동안 실시간으로 다시 검사하기

⏱ 훈련생 실습 11분

`main.js` 맨 아래에 이어서 칩니다.

```js
inputs.forEach((input) => {
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') {
      showError(input, getErrorMessage(input));
    }
  });
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

1. 페이지를 새로고침하고 이메일에 `min`을 천천히 쳐 보세요. **아무 오류도 안 떠요.** (아직 제출 전이라 `aria-invalid`가 없으니까요.)
2. **가입하기** → 이메일 칸에 `이메일 모양이 아니에요...`
3. 이메일 칸에 이어서 `@example.com`을 치는 **순간** 오류 문구가 사라지고 칸 색도 돌아와요.
4. 약관 체크박스도 체크하는 순간 오류가 사라져요. (체크박스도 바뀔 때 `input` 이벤트가 일어나요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `input.addEventListener('input', ...)` | 칸마다 글자가 바뀔 때마다 (Day 06) |
| `getAttribute('aria-invalid') === 'true'` | 이미 "틀렸다"고 알려 준 칸만. `getAttribute`는 **글자**를 돌려주니 `'true'`와 비교 (JS 인터랙션 ①) |
| `showError(input, getErrorMessage(input))` | 다시 검사해서 결과대로 보여 주기. 맞으면 `''`라서 문구와 `aria-invalid`가 지워져요 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 8의 `if (...) { ... }`를 지우고 안의 `showError(...)` 한 줄만 남겨 보세요. → 새로고침 후 이메일에 한 글자만 쳐도 바로 빨간 글씨가 떠요. 직접 써 보면 왜 오늘 방법을 골랐는지 느껴질 거예요. 확인했으면 되돌려 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 124분

### 기본 과제 — 배송지 입력 폼

⏱ 훈련생 실습 78분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `day06c-form-validation/exercises/` 폴더를 VS Code로 열고 `exercise.js`의 **TODO**를 순서대로 채우세요. `index.html`을 Live Server로 열어 직접 입력해 보며 확인합니다. (`index.html`에는 `required`, `pattern`, `aria-describedby`, `novalidate`까지 다 들어 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

할 일 요약:
1. `getErrorMessage` — 빈칸, 연락처 모양, 우편번호 모양(숫자 5자리) 문구
2. `showError` — 오류 문구 넣기와 `aria-invalid`
3. 제출: 막기 → 모든 칸 검사 → 첫 틀린 칸에 `focus()` 또는 완료 문구 + `reset()`
4. 틀린 칸만 실시간으로 다시 검사
5. 배송 메모 글자 수 `12/50` 표시 (`reset()` 뒤에는 `0/50`으로)

### 도전 과제 — 더 친절한 회원가입 폼

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고 `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!) 먼저 **수업에서 친 `main.js` 내용을 전부 `challenge.js`에 복사**해서 시작해요. (`challenge.html`은 수업 화면에 오류 요약 상자와 비밀번호 강도 자리가 더 있어요.)
- 아이디에 **빈칸만** 넣으면 오류 (`trim()`)
- 비밀번호를 칠 때마다 강도 표시 (`너무 짧아요 (5/8)` / `보통이에요` / `튼튼해요`)
- 제출 시 틀린 칸이 있으면 위쪽에 `입력을 확인해 주세요. (3곳)` 요약
- 비밀번호를 고치면 확인 칸도 다시 검사 (한 번 제출해서 검사가 시작된 뒤에만)

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 검사 규칙 → 테스트 케이스 표

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | QA 보조 | **경계값 테스트 케이스** 만들기 |

1. **맥락 주기**: 내 검사 규칙(필수, 길이, 형식)을 적어요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 폼 검사 규칙을 깨 보는 테스트 입력을 표로 만들어 줘(입력값 · 기대 결과). 경계값(딱 최소·최대)을 꼭 포함해.
[규칙]
```

3. **검증**: 표의 입력을 **직접 넣어** 기대 결과와 다르면 내 코드나 표를 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` (그 칸부터 아래 칸 검사가 멈춤) | 오류 자리 `<p>`의 `id`가 "입력칸 id + `-error`" 규칙과 다름 (오타) | HTML의 `id` 철자 확인 |
| 가입하기를 누르면 화면이 깜빡이고 칸이 비워짐 | `event.preventDefault()`가 없음 (`novalidate`를 붙이면 틀려도 제출돼요) | 리스너 맨 위에 `event.preventDefault();` |
| 우리 문구 대신 브라우저 말풍선이 뜸 | `<form>`에 `novalidate`를 안 붙임 | `<form class="signup-form" novalidate>` |
| 오류 문구가 하나도 안 뜨고 바로 환영 문구 | 입력칸에 `required`·`pattern` 등을 안 써서 검사할 게 없음 | Step 2 HTML 속성 확인 |
| 휴대폰을 맞게 써도 `010-1234-5678 모양으로...` | `pattern` 오타 (`[0-9]{4}`를 `[0-9]{3}`으로 등), 또는 하이픈 대신 다른 기호 | `pattern="010-[0-9]{4}-[0-9]{4}"` 그대로 |
| 비밀번호를 짧게 써도 `tooShort` 오류가 안 뜸 | `minlength` 오타, 또는 콘솔에서 `value`를 코드로 넣어 시험함 | 키보드로 직접 쳐서 확인 (MDN: 코드로 넣은 값은 `tooShort`가 아님) |
| 고쳐도 빨간 글씨가 안 사라짐 | Step 8 실시간 검사가 없음, 또는 `=== true`(불리언)로 비교 | `getAttribute(...) === 'true'` |
| `Uncaught ReferenceError: passwordInput is not defined` (가입하기를 누를 때) | Step 7의 `const passwordInput = ...` 줄을 안 쳤음 | Step 7 첫 번째 고칠 곳 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `required`, `type="email"`, `minlength`, `pattern`이 각각 무엇을 검사하는지 말할 수 있다
- [ ] "검사는 HTML이, 보여 주기는 JS가"의 뜻을 설명할 수 있다
- [ ] `validity.valueMissing` 같은 검사 결과로 우리말 문구를 고를 수 있다
- [ ] 오류 문구를 `aria-describedby`로 입력칸과 잇고, 틀린 칸에 `aria-invalid="true"`를 붙인다
- [ ] 제출하면 첫 번째 틀린 칸으로 `focus()`를 옮긴다
- [ ] 화면 검사만으로는 안전하지 않고, 서버에서도 검사해야 한다는 것을 안다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

지금까지 상품 데이터와 문구는 모두 JS·HTML 파일 안에 직접 적었어요. 다음 시간(Day 07)에는 코드를 여러 파일로 나누는 **모듈(`import`/`export`)** 과, `products.json` 파일에서 데이터를 **받아 오는 `fetch`** 를 배워요. 오늘 만든 회원가입 폼도 실제 서비스라면 그 내용을 `fetch`로 서버에 보내게 돼요.
