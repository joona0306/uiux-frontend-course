// JS 폼 검사 기본 과제 정답 예시

// TODO 1. 검사는 브라우저가 이미 해 뒀어요(required, pattern). 우리는 결과(validity)를 읽고 "말"만 정해요.
function getErrorMessage(input) {
  if (input.validity.valueMissing) {
    return '필수 항목이에요.';
  }
  if (input.validity.patternMismatch) {
    // 같은 "모양 틀림"이라도 칸마다 고치는 방법이 달라서, 문구도 칸에 맞게
    if (input.id === 'phone') {
      return '010-1234-5678 모양으로 입력해 주세요.';
    }
    if (input.id === 'zipcode') {
      return '우편번호는 숫자 5자리예요.';
    }
  }
  return '';
}

// TODO 2. 오류 문구 자리는 "입력칸 id + '-error'" 규칙으로 찾아요. 규칙이 있으면 함수 하나로 모든 칸을 처리할 수 있어요.
function showError(input, message) {
  const errorText = document.querySelector(`#${input.id}-error`);
  errorText.textContent = message;

  if (message === '') {
    input.removeAttribute('aria-invalid');
  } else {
    input.setAttribute('aria-invalid', 'true');
  }
}

// TODO 3.
const form = document.querySelector('.address-form');
const formResult = document.querySelector('.form-result');
const inputs = form.querySelectorAll('input'); // 메모는 textarea 라서 여기 안 들어가요 (검사할 게 없으니 괜찮아요)
const receiverInput = document.querySelector('#receiver');
const memoInput = document.querySelector('#memo');
const memoCount = document.querySelector('#memo-count');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let firstInvalid = null;
  inputs.forEach((input) => {
    const message = getErrorMessage(input);
    showError(input, message);
    if (message !== '' && firstInvalid === null) {
      firstInvalid = input;
    }
  });

  if (firstInvalid !== null) {
    formResult.textContent = '';
    firstInvalid.focus(); // 어디를 고쳐야 하는지 바로 그 칸으로
    return;
  }

  formResult.textContent = `${receiverInput.value}님 앞으로 배송할게요!`;
  form.reset();
  memoCount.textContent = '0/50'; // TODO 5. reset 은 input 이벤트를 일으키지 않아서 글자 수는 직접
});

// TODO 4. 처음부터 다그치지 않고, "이미 틀렸다고 알려 준 칸"만 고칠 때마다 다시 검사
inputs.forEach((input) => {
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') {
      showError(input, getErrorMessage(input));
    }
  });
});

// TODO 5. 글자 수 = value.length (Day 06 기본 과제와 같아요)
memoInput.addEventListener('input', () => {
  memoCount.textContent = `${memoInput.value.length}/50`;
});
