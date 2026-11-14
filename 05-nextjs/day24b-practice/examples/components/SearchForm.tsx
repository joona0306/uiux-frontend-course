// ===== Step 5. 검색 결과 페이지 — searchParams =====
// next/form 의 Form: action 이 글자 주소면, 입력값을 주소 뒤 ?q=... 로 붙여 그 주소로 이동해요.
// 입력값은 주소(searchParams)가 기억하니 useState 가 필요 없어요 → 서버 컴포넌트로 둬도 돼요.
import Form from 'next/form';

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
      <button className="filter-btn" type="submit">
        검색
      </button>
    </Form>
  );
}
