# F07 완성 기준표

## `Prototype` 페이지 프레임
| 프레임 | 크기 | 내용 |
|---|---|---|
| `proto-list` | 375 × 812 (H **Fixed**, Clip content) | F06 `list-mobile` 복사본, 카드 8장 |
| `proto-detail` | 375 × 812 | back-bar(44+) · image 280 · Tag · 이름 · 가격 · `장바구니 담기`(W Fill, min 44) |
| `proto-cart` | 375 × 812 | 상품 줄 2개(셔츠·토트백) · 합계 `68,000원` · `주문하기`(W Fill, min 44) |
| `toast-added` | W Fixed 343, H Hug | 어두운 바탕(`color/text`) · Gap Auto · `장바구니에 담았어요` · `보기` 버튼 |

## 연결 표 (Prototype 탭)
| 출발 (핫스팟) | 트리거 | 액션 | 도착 / 설정 |
|---|---|---|---|
| `proto-list` 카드 8장 | On click/On tap | Navigate to | `proto-detail` |
| `proto-list` `장바구니 0` | On click/On tap | Navigate to | `proto-cart` |
| `proto-detail` `back-bar` | On click/On tap | Back | — |
| `proto-detail` `장바구니 담기` | On click/On tap | Open overlay | `toast-added` · 아래 가운데 · Close when clicking outside ✅ · Add background ❌ |
| `proto-list` 카드 8장 **안의** `담기` 버튼 | On click/On tap | Open overlay | `toast-added` (위와 같은 설정). Present에서 버튼은 알림, 카드 다른 곳은 상세 |
| `toast-added` `보기` | On click/On tap | Navigate to | `proto-cart` |
| `proto-cart` 뒤로 | On click/On tap | Back | — |
| `FilterButton` false ↔ true | On click/On tap | Change to | Smart animate · 200ms |

| 프레임 설정 | 값 |
|---|---|
| `proto-list` Scroll behavior → Overflow | **Vertical** |
| 흐름 시작점 | `proto-list` |

## Present로 확인할 순서
1. 시작 화면 = 목록. 위아래 스크롤로 토트백 카드까지 보임.
2. 카드 → 상세. 뒤로 → 목록.
3. 상세 → 담기 → 아래 알림. 밖을 누르면 닫힘. 다시 담기 → `보기` → 장바구니.
4. 장바구니 → 뒤로 → 직전 화면.
5. 카테고리 버튼을 누르면 부드럽게 색이 바뀜.

## 사용성 테스트 기록 예시 (모양만 보세요 — 숫자는 예시)
| 문제 | 몇 명 | 심각도 | 고칠 방법 |
|---|---|---|---|
| T3에서 장바구니 위치를 못 찾고 카드를 먼저 누름 | 3 / 5 | 중간 | 헤더 `장바구니 0` 을 버튼 모양으로 + 아이콘 |
| 알림의 `보기` 를 못 보고 밖을 눌러 닫음 | 2 / 5 | 낮음 | `보기` 를 primary로 바꾸기 |

## 6절. 팀에 넘기기 (댓글·주석·Ready for dev)
| 할 일 | 완성 모습 |
|---|---|
| 댓글 | 짝꿍 파일 `proto-detail` 위에 근거가 붙은 댓글 1개 (예: "뒤로 가기 글자가 작아 보여요 — U2도 여기서 머뭇거림") |
| 주석 | `detail-mobile` 의 `back-bar`·`장바구니 담기` 버튼에 주석 2개 (min height 44, 누르면 일어나는 일) |
| Ready for dev | `list-mobile` 프레임 이름표 옆에 Ready for dev 표시, Dev Mode 왼쪽 **Ready for dev** 목록에 보임 |
