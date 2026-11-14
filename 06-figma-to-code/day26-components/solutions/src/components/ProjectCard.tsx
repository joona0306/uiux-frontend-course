import Button from './Button.tsx';
import Tag from './Tag.tsx';

// Day 26 기본 과제 + 도전 과제 정답 — ProjectCard
type ProjectCardProps = {
  title: string;
  summary: string;
  tags: string[]; // 글자 여러 개의 배열
  thumbnail: string;
  // 도전 과제 ① showImage — Figma 의 Boolean 속성(레이어 보이기/숨기기) → boolean
  showImage?: boolean;
};

// 도전 과제 ① showImage — Figma 의 Boolean 속성(레이어 보이기/숨기기)을 조건부 렌더링으로
function ProjectCard({ title, summary, tags, thumbnail, showImage = true }: ProjectCardProps) {
  return (
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      {showImage && (
        <img className="block h-40 w-full rounded-md bg-background object-cover" src={thumbnail} alt={title} />
      )}

      {/* TODO 4. map 의 두 번째 값(index)으로 첫 태그만 primary */}
      <div className="flex flex-wrap gap-xs">
        {tags.map((tag, index) => (
          <Tag key={tag} tone={index === 0 ? 'primary' : 'neutral'}>
            {tag}
          </Tag>
        ))}
      </div>

      <h2 className="text-title font-bold">{title}</h2>
      <p className="text-body text-text-muted">{summary}</p>

      {/* 버튼 자리 — 가로 방향 flex 안이라 fullWidth 가 없으면 Hug, 있으면 Fill */}
      <div className="flex">
        {/* TODO 5. fullWidth 처럼 값 없이 이름만 쓰면 fullWidth={true} 와 같아요 */}
        {/* 도전 과제 ② icon 으로 화살표 글자를 넘겨요 */}
        <Button variant="ghost" fullWidth icon="→">
          자세히 보기
        </Button>
      </div>
    </article>
  );
}

export default ProjectCard;
