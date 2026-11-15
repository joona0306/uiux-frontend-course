// JS 폼 검사 도전 과제 정답 예시
// 수업 완성본(examples/main.js)에 빈칸만 입력 막기, 비밀번호 강도, 오류 요약, 확인 칸 다시 검사를 더했어요.

const form = document.querySelector('.signup-form');
const formResult = document.querySelector('.form-result');
const inputs = form.querySelectorAll('input');
const userIdInput = document.querySelector('#signup-id');
const passwordInput = document.querySelector('#signup-password');
const confirmInput = document.querySelector('#signup-password-confirm');
const strengthText = document.querySelector('#signup-password-strength');
const errorSummary = document.querySelector('.error-summary');
let submitted = false; // 4. 한 번이라도 제출해서 검사가 시작됐는지 (제출 전에는 오류 표시를 붙이지 않아요)

function getErrorMessage(input) {
  if (input.validity.valueMissing) {
    return '필수 항목이에요.';
  }
  // 1. required 는 빈 글자('')만 잡아요. 빈칸만 있는 글자는 trim() 으로 잘라서 직접 확인
  if (input.id === 'signup-id' && input.value.trim() === '') {
    return '아이디를 입력해 주세요.';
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
  if (input.id === 'signup-password-confirm' && input.value !== passwordInput.value) {
    return '비밀번호가 서로 달라요.';
  }
  return '';
}

function showError(input, message) {
  const errorText = document.querySelector(`#${input.id}-error`);
  errorText.textContent = message;

  if (message === '') {
    input.removeAttribute('aria-invalid');
  } else {
    input.setAttribute('aria-invalid', 'true');
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  submitted = true;

  let firstInvalid = null;
  let errorCount = 0; // 3. 틀린 칸 개수

  inputs.forEach((input) => {
    const message = getErrorMessage(input);
    showError(input, message);
    if (message !== '') {
      errorCount += 1;
      if (firstInvalid === null) {
        firstInvalid = input;
      }
    }
  });

  if (firstInvalid !== null) {
    // 3. 요약 상자: role="alert" 라서 글자가 바뀌면 화면 읽기 프로그램이 바로 읽어 줘요
    errorSummary.textContent = `입력을 확인해 주세요. (${errorCount}곳)`;
    errorSummary.hidden = false;
    formResult.textContent = '';
    firstInvalid.focus();
    return;
  }

  errorSummary.hidden = true;
  formResult.textContent = `${userIdInput.value.trim()}님, 가입을 환영해요!`;
  form.reset();
  submitted = false; // 새 가입 폼처럼 다시 시작
  strengthText.textContent = ''; // reset 은 input 이벤트를 안 일으켜서 직접 비워요
});

inputs.forEach((input) => {
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') {
      showError(input, getErrorMessage(input));
    }
  });
});

// 2. 비밀번호 강도 — 범위 조건은 큰 기준부터 (Day 02 Step 3)
passwordInput.addEventListener('input', () => {
  const length = passwordInput.value.length;
  if (length >= 12) {
    strengthText.textContent = '튼튼해요';
  } else if (length >= 8) {
    strengthText.textContent = '보통이에요';
  } else if (length >= 1) {
    strengthText.textContent = `너무 짧아요 (${length}/8)`;
  } else {
    strengthText.textContent = '';
  }

  // 4. 제출해서 검사가 시작된 뒤에, 확인 칸에 이미 글자가 있으면 다시 비교
  //    (제출 전에는 aria-invalid 를 붙이지 않아요 — 위 input 리스너와 같은 약속)
  if (submitted && confirmInput.value !== '') {
    showError(confirmInput, getErrorMessage(confirmInput));
  }
});
