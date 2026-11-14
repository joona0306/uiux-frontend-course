// ===== Step 1. 프로젝트 카드 목록 =====
// 프로젝트 하나 = 카드 하나. state 없이 props 만 받아요.
import type { Project } from '../types.ts';

type ProjectCardProps = {
  project: Project;
  // ===== Step 2. 좋아요를 App 으로 끌어올리기 =====
  liked: boolean;
  onToggleLike: (slug: string) => void;
};

function ProjectCard({ project, liked, onToggleLike }: ProjectCardProps) {
  return (
    <li className="project-card">
      <img className="project-image" src={project.thumbnail} alt={project.title} />
      <div className="project-info">
        <h2 className="project-title">{project.title}</h2>
        <p className="project-summary">{project.summary}</p>
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        {/* ===== Step 2. 좋아요를 App 으로 끌어올리기 ===== */}
        <button className="like-btn" type="button" onClick={() => onToggleLike(project.slug)}>
          {liked ? '♥ 좋아요' : '♡ 좋아요'}
        </button>
      </div>
    </li>
  );
}

export default ProjectCard;
