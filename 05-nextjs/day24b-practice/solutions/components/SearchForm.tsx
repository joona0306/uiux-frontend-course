// 검색 폼 정답 — 기본 과제(카테고리) + 도전 과제(정렬)
// <select> 도 name 이 있으면 제출할 때 주소에 붙어요: /search?q=캔버스&category=신발&sort=low
// 값은 주소가 기억하니 useState 없이 defaultValue 로 "처음 보일 값"만 정해요. (react.dev: 제어하지 않는 select 는 defaultValue)
import Form from 'next/form';

const categories = ['전체', '상의', '하의', '신발', '가방'];

// 서버(검색 페이지)가 주소에서 꺼내 넘겨 주는 처음 값들 — 모두 글자
type SearchFormProps = {
  defaultValue: string;
  defaultCategory: string;
  defaultSort: string;
};

export default function SearchForm({ defaultValue, defaultCategory, defaultSort }: SearchFormProps) {
  return (
    <Form action="/search" className="search-form">
      <input
        className="search"
        name="q"
        type="text"
        placeholder="상품 이름 검색"
        defaultValue={defaultValue}
      />
      {/* TODO 1. 카테고리 고르기 */}
      <select className="filter-btn" name="category" defaultValue={defaultCategory}>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      {/* 도전 과제: 정렬 */}
      <select className="filter-btn" name="sort" defaultValue={defaultSort}>
        <option value="default">기본 순</option>
        <option value="low">낮은 가격 순</option>
        <option value="high">높은 가격 순</option>
      </select>
      <button className="filter-btn" type="submit">
        검색
      </button>
    </Form>
  );
}
