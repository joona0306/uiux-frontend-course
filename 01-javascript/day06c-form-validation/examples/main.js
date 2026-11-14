// JS 폼 검사 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// (Step 1, 2 는 HTML 만 치는 단계라 index.html 에 있어요.)

// ===== Step 3. 제출을 JS가 받기 =====
const form = document.querySelector('.signup-form');
const formResult = document.querySelector('.form-result');
const inputs = form.querySelectorAll('input'); // ← Step 6 에서 추가: 폼 "안의" 입력칸만 찾기
const userIdInput = document.querySelector('#signup-id'); // ← Step 6 에서 추가
const passwordInput = document.querySelector('#signup-password'); // ← Step 7 에서 추가

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침 막기 (Day 06)

  // ===== Step 6. 제출할 때 모든 칸 검사하기 =====
  // (Step 3 에서 쳤던 console.log 줄은 지웠어요)
  let firstInvalid = null; // 처음으로 틀린 칸 (없으면 null)

  inputs.forEach((input) => {
    const message = getErrorMessage(input);
    showError(input, message);
    if (message !== '' && firstInvalid === null) {
      firstInvalid = input;
    }
  });

  if (firstInvalid !== null) {
    formResult.textContent = '';
    firstInvalid.focus(); // 키보드 위치를 첫 번째 틀린 칸으로
    return;               // 가입 처리는 하지 않고 여기서 끝
  }

  formResult.textContent = `${userIdInput.value}님, 가입을 환영해요!`;
  form.reset(); // 모든 칸을 처음 상태로
});

// ===== Step 4. 칸마다 오류 문구 정하는 함수 만들기 =====
// 브라우저가 검사한 결과(validity)를 보고, 우리 말로 된 문구를 돌려줘요. 문제가 없으면 빈 글자 ''
function getErrorMessage(input) {
  if (input.validity.valueMissing) {
    return '필수 항목이에요.';
  }
  if (input.validity.typeMismatch) {
    return '이메일 모양이 아니에요. 예: minji@example.com';
  }
  if (input.validity.tooShort) {
    return '8자 이상 입력해 주세요.';
  }
  if (input.validity.patternMismatch) {
    return '010-1234-5678 모양으로 입력해 주세요.';
  }
  // ===== Step 7. 비밀번호 확인 — 같은지 검사하기 =====
  // HTML 속성으로는 "두 칸이 같은지"를 검사할 수 없어서 JS 로 직접 비교해요
  if (input.id === 'signup-password-confirm' && input.value !== passwordInput.value) {
    return '비밀번호가 서로 달라요.';
  }
  return '';
}

// ===== Step 5. 오류를 화면에 보여 주는 함수 만들기 =====
function showError(input, message) {
  // 입력칸 id 가 'email' 이면 오류 문구 자리는 id 가 'signup-email-error' 인 <p>
  const errorText = document.querySelector(`#${input.id}-error`);
  errorText.textContent = message;

  if (message === '') {
    input.removeAttribute('aria-invalid'); // 문제 없으면 속성 지우기
  } else {
    input.setAttribute('aria-invalid', 'true'); // 화면 읽기 프로그램에 "틀린 칸"이라고 알려요
  }
}

// ===== Step 8. 고치는 동안 실시간으로 다시 검사하기 =====
// 처음부터 한 글자마다 빨갛게 하면 아직 쓰는 중인 사람을 다그치는 셈이에요.
// 그래서 "이미 오류가 보이는 칸"만, 고칠 때마다 다시 검사해요.
inputs.forEach((input) => {
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') {
      showError(input, getErrorMessage(input));
    }
  });
});
