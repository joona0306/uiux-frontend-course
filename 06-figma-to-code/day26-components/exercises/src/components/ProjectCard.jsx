import Button from './Button.jsx';
import Tag from './Tag.jsx';

// Day 26 기본 과제 — Figma 컴포넌트 "ProjectCard"
// 이미지·제목·요약은 이미 만들어 두었어요.
function ProjectCard({ title, summary, tags, thumbnail }) {
  return (
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img className="block h-40 w-full rounded-md bg-background object-cover" src={thumbnail} alt={title} />

      {/* TODO 4. tags 배열을 map 으로 돌려 Tag 를 그리세요.
          - 바깥 <div className="flex flex-wrap gap-xs"> 로 감싸기 (Horizontal + Wrap, Gap space/xs)
          - 첫 번째 태그(index 가 0)만 tone="primary", 나머지는 tone="neutral"
          - key 에는 태그 글자(tag)를 써요 */}


      <h2 className="text-title font-bold">{title}</h2>
      <p className="text-body text-text-muted">{summary}</p>

      {/* 버튼 자리 — 가로 방향 Auto layout(flex). 이 안에서 버튼은 기본이 Hug(글자만큼)예요. */}
      <div className="flex">
        {/* TODO 5. Button 인스턴스를 놓으세요: variant="ghost", fullWidth, 글자 '자세히 보기'
            fullWidth 를 지웠다 붙였다 해 보세요. 없으면 Hug, 있으면 Fill container(가로 꽉). */}

      </div>
    </article>
  );
}

export default ProjectCard;
