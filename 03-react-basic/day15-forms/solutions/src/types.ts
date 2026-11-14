// src/types.ts — 방명록에서 쓰는 데이터의 모양(타입)

// 방명록 글 하나 (목록에 들어가는 모양)
// 도전 과제 3. 공감 수 likes 칸을 더했어요.
export type Entry = {
  id: string;
  name: string;
  message: string;
  likes: number;
};

// 폼이 부모(App)에게 보내는 값 — 아직 id 가 없어요. id 는 App 이 붙여요.
// Omit<Entry, 'id' | 'likes'> = Entry 에서 id 와 likes 칸을 뺀 모양 → { name: string; message: string }
// (도전 과제로 likes 를 더했으니 함께 빼요. 공감 수는 App 이 0 으로 붙여요)
export type EntryInput = Omit<Entry, 'id' | 'likes'>;
