# GA4 이벤트 계획 — pro-ready (R04 도전 과제 예시)

| 알고 싶은 질문 | 이벤트 이름 | 언제 보내나 | 매개변수 (이름: 값) | 코드 위치 |
|---|---|---|---|---|
| 상세 페이지에서 방문 안내를 열어 보나? 어느 장소? | `open_visit_guide` | "방문 전 확인하기" 클릭 | `place_name`: 장소 이름 | `components/VisitGuideButton.tsx` |
| 링크를 공유하나? 어느 페이지? | `copy_link` | "링크 복사" 성공 | `page_path`: 주소 경로 | `components/ShareButton.tsx` |
| 홈 슬라이드를 넘겨 보나? 어느 쪽으로? | `change_slide` | ← → 버튼·화살표 키 | `direction`: next/prev, `slide_title`: 새 장소 이름 | `components/ImageSlider.tsx` |

- 이름 규칙: 영어 소문자와 밑줄, 글자로 시작 (GA4 도움말 "Event naming rules"). `page_view` 처럼 예약된 이름은 쓰지 않아요.
- 개인정보 없음: 장소 이름·주소 경로만 보내요.
- 매개변수(`place_name` 등)를 일반 보고서에서 보려면 **관리 → 맞춤 정의**에서 이벤트 범위 맞춤 측정기준으로 등록해요. 등록 뒤 24–48시간부터 보여요. 실시간·DebugView에서는 등록 없이도 보여요.
