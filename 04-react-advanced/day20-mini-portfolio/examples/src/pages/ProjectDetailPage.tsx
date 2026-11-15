// ===== Step 5. 프로젝트 상세 페이지 만들기 =====
// 주소 /projects/cafe-app → useParams() 가 { slug: 'cafe-app' } 을 줘요.
import { useParams, Link } from 'react-router';
import { projects } from '../data/projects.ts';

function ProjectDetailPage() {
  const { slug } = useParams<'slug'>();
  // slug는 원래 문자열이라 Day 17의 id처럼 Number()가 필요 없어요.
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section>
        <h1 className="text-2xl font-bold">프로젝트를 찾을 수 없어요</h1>
        <Link className="mt-4 inline-block text-blue-600 hover:underline" to="/projects">
          ← 프로젝트 목록으로
        </Link>
      </section>
    );
  }

  return (
    <article>
      <Link className="text-sm text-gray-500 hover:underline" to="/projects">
        ← 프로젝트 목록
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-gray-500">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs">
            {tag}
          </li>
        ))}
      </ul>
      <img
        className="mt-6 w-full rounded-xl bg-gray-200"
        src={project.thumbnail}
        alt={project.title}
      />
      <p className="mt-6 leading-relaxed">{project.description}</p>
    </article>
  );
}

export default ProjectDetailPage;
