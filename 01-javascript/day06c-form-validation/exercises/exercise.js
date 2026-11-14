// JS 폼 검사 기본 과제 — 배송지 입력 폼
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 화면에서 확인하세요.
// index.html 의 <form> 에는 이미 novalidate 가 붙어 있어서, 브라우저 말풍선 대신 우리 문구를 보여 줘야 해요.

// TODO 1. 입력칸(input)을 받아 오류 문구를 돌려주는 getErrorMessage 함수를 만드세요. 문제가 없으면 ''.
//   - 비어 있으면(validity.valueMissing)                   → '필수 항목이에요.'
//   - 모양이 틀리면(validity.patternMismatch) 칸마다 다르게:
//       id 가 'phone' 이면   → '010-1234-5678 모양으로 입력해 주세요.'
//       id 가 'zipcode' 이면 → '우편번호는 숫자 5자리예요.'


// TODO 2. 입력칸과 문구를 받아 화면에 보여 주는 showError 함수를 만드세요.
//   - 오류 문구 자리: 입력칸 id 뒤에 '-error' 를 붙인 id 의 <p>  (예: #phone-error)
//   - 문구가 '' 이면 aria-invalid 속성을 지우고(removeAttribute), 아니면 'true' 로


// TODO 3. 폼(.address-form)이 제출되면
//   - 새로고침을 막고(preventDefault)
//   - 폼 안의 모든 input 을 검사해 showError 로 보여 주고 (form.querySelectorAll('input'))
//   - 틀린 칸이 하나라도 있으면 "처음 틀린 칸"에 focus() 하고 끝 (return)
//   - 모두 맞으면 .form-result 에 '민지님 앞으로 배송할게요!' 처럼 (받는 분 이름 사용) 보여 주고 form.reset()
//   확인: 빈칸으로 제출 → 네 칸 모두 '필수 항목이에요.', 포커스는 '받는 분' 칸


// TODO 4. 이미 오류가 보이는 칸(aria-invalid 가 'true')은 글자를 고칠 때마다(input 이벤트) 다시 검사하세요.
//   확인: 우편번호에 '0452' 로 제출 → 오류 → '04524' 로 고치는 순간 오류 문구가 사라져요


// TODO 5. 배송 메모(#memo)에 글자를 칠 때마다 #memo-count 를 '12/50' 처럼 바꾸세요.
//   - 그리고 TODO 3 에서 form.reset() 한 뒤에도 '0/50' 으로 되돌리세요. (코드로 비우면 input 이벤트가 안 일어나요 — Day 06)
