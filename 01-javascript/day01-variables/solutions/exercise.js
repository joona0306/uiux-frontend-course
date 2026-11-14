// Day 01 기본 과제 정답 예시
// 이름·직무 같은 값은 여러분 것으로 달라도 정답이에요.

// TODO 1. 자료형에 맞게 변수 만들기 — 바뀌지 않는 값이라 const
const myName = '민지';
const job = 'UI 디자이너';
const careerYears = 2;       // 숫자는 따옴표 없이 (계산에 쓸 거니까)
const isJobSeeking = true;   // 참/거짓은 불리언

// TODO 2. 쉼표로 여러 값을 한 번에 출력
console.log(myName, job, careerYears, isJobSeeking);

// TODO 3. 문자열 + 문자열 = 이어 붙이기
const introduce = '안녕하세요, ' + myName + '입니다.';
console.log(introduce); // 안녕하세요, 민지입니다.

// TODO 4. 숫자 + 숫자 = 더하기
const nextYearCareer = careerYears + 1;
console.log('내년 경력:', nextYearCareer); // 내년 경력: 3

// TODO 5. 비교 연산자는 true/false로 답해요
const isSenior = careerYears >= 3;
console.log('3년 이상인가요?', isSenior); // 3년 이상인가요? false

// TODO 6. typeof로 종류 확인
console.log(typeof careerYears);  // number
console.log(typeof isJobSeeking); // boolean
