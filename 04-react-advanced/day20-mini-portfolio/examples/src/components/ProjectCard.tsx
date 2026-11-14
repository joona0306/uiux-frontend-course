// ===== Step 4. 프로젝트 목록 페이지 만들기 =====
// 프로젝트 1개 = 카드 1개. Home과 Projects 두 페이지에서 함께 써요.
// flex-1: 가로로 놓일 때 형제 카드들과 같은 너비로 나눠 가져요.
import { Link } from 'react-router';
import type { Project } from '../types.ts';

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="flex-1 overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/projects/${project.slug}`}>
        <img
          className="h-48 w-full bg-gray-200 object-cover"
          src={project.thumbnail}
          alt={project.title}
        />
        <div className="p-5">
          <h3 className="text-lg font-bold">{project.title}</h3>
          <p className="mt-1 text-sm text-gray-500">{project.summary}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </li>
  );
}

export default ProjectCard;
