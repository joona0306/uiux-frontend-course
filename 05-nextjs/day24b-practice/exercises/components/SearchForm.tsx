// next/form 의 Form: action 이 글자 주소면, 입력값을 주소 뒤 ?q=... 로 붙여 그 주소로 이동해요.
// 입력값은 주소(searchParams)가 기억하니 useState 가 필요 없어요 → 서버 컴포넌트로 둬도 돼요.
import Form from 'next/form';

// TODO 1-1. props 로 defaultCategory 도 받으세요. 받는 값의 모양(type SearchFormProps)에도 `defaultCategory: string;` 을 더하세요.
type SearchFormProps = {
  defaultValue: string; // 입력창에 처음 보일 글자 (주소의 ?q= 값)
};

export default function SearchForm({ defaultValue }: SearchFormProps) {
  return (
    <Form action="/search" className="search-form">
      {/* name="q" → 제출하면 /search?q=입력값 */}
      <input
        className="search"
        name="q"
        type="text"
        placeholder="상품 이름 검색"
        defaultValue={defaultValue}
      />
      {/* TODO 1-2. 입력창 바로 아래에 카테고리 <select> 를 만드세요.
          - name="category", className="filter-btn", defaultValue={defaultCategory}
          - <option> 5개: 전체, 상의, 하의, 신발, 가방 (value 와 글자를 같게) — 배열 + map 으로 만들면 짧아요 */}
      <button className="filter-btn" type="submit">
        검색
      </button>
    </Form>
  );
}
