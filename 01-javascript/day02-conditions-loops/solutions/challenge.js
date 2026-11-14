// Day 02 도전 과제 정답 예시

// 1~2. 바깥 for = 몇 단(2~9), 안쪽 for = 곱하는 수(1~9)
// 바깥 한 바퀴가 돌 때마다 안쪽은 9바퀴를 모두 돌아요. (8단 x 9줄 = 72줄)
for (let dan = 2; dan <= 9; dan++) {
  console.log('--- ' + dan + '단 ---');

  for (let i = 1; i <= 9; i++) {
    console.log(dan + ' x ' + i + ' = ' + dan * i);
  }
}

// 3. 홀수 단만: 2로 나눈 나머지가 1이면 홀수
// (반복 변수 dan, i는 for의 { } 안에서만 쓰이는 이름이라, 아래에서 다시 만들어도 괜찮아요)
for (let dan = 2; dan <= 9; dan++) {
  if (dan % 2 === 1) {
    console.log('--- ' + dan + '단 (홀수 단) ---');

    for (let i = 1; i <= 9; i++) {
      console.log(dan + ' x ' + i + ' = ' + dan * i);
    }
  }
}
