// src/types.ts — 방명록에서 쓰는 데이터의 모양(타입)

// 방명록 글 하나 (목록에 들어가는 모양)
export type Entry = {
  id: string;
  name: string;
  message: string;
};

// 폼이 부모(App)에게 보내는 값 — 아직 id 가 없어요. id 는 App 이 붙여요.
// Omit<Entry, 'id'> = Entry 에서 id 칸만 뺀 모양 → { name: string; message: string }
export type EntryInput = Omit<Entry, 'id'>;
