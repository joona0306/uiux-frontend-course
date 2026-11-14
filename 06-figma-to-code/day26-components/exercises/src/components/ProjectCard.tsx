// TODO 4·5 에서 아래 두 줄의 맨 앞 // 를 지워요. (아직 안 쓰는 import 는 TypeScript 가 "안 쓰는 값"이라고 빨간 줄을 그어서 꺼 두었어요.)
// import Button from './Button.tsx';
// import Tag from './Tag.tsx';

// Day 26 기본 과제 — Figma 컴포넌트 "ProjectCard"
// 이미지·제목·요약은 이미 만들어 두었어요.
type ProjectCardProps = {
  title: string;
  summary: string;
  tags: string[]; // 글자 여러 개의 배열
  thumbnail: string;
};

function ProjectCard({ title, summary, thumbnail }: ProjectCardProps) {
  return (
    <article className="flex flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img className="block h-40 w-full rounded-md bg-background object-cover" src={thumbnail} alt={title} />

      {/* TODO 4. tags 배열을 map 으로 돌려 Tag 를 그리세요.
          - 맨 위 // import Tag … 줄의 // 를 지우고, 위 function ProjectCard 의 괄호 { } 안 thumbnail 앞에 tags, 를 추가
          - 바깥 <div className="flex flex-wrap gap-xs"> 로 감싸기 (Horizontal + Wrap, Gap space/xs)
          - 첫 번째 태그(index 가 0)만 tone="primary", 나머지는 tone="neutral"
          - key 에는 태그 글자(tag)를 써요 */}


      <h2 className="text-title font-bold">{title}</h2>
      <p className="text-body text-text-muted">{summary}</p>

      {/* 버튼 자리 — 가로 방향 Auto layout(flex). 이 안에서 버튼은 기본이 Hug(글자만큼)예요. */}
      <div className="flex">
        {/* TODO 5. 맨 위 // import Button … 줄의 // 를 지우고, Button 인스턴스를 놓으세요: variant="ghost", fullWidth, 글자 '자세히 보기'
            fullWidth 를 지웠다 붙였다 해 보세요. 없으면 Hug, 있으면 Fill container(가로 꽉). */}

      </div>
    </article>
  );
}

export default ProjectCard;
