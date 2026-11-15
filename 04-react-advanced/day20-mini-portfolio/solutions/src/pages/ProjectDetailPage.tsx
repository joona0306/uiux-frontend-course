// 주소 /projects/cafe-app → useParams() 가 { slug: 'cafe-app' } 을 줘요.
import { useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { projects } from '../data/projects.ts';
import ProjectCard from '../components/ProjectCard.tsx';

function ProjectDetailPage() {
  const { slug } = useParams<'slug'>();

  // 도전 ②. 아래 "다른 프로젝트"를 누르면 주소만 바뀌고 스크롤은 아래에 남아 있어요.
  // slug가 바뀔 때마다 맨 위로 올려 줘요. (훅이라 if-return 보다 위에 둬요)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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

  // 도전 ②. 지금 프로젝트를 뺀 나머지
  const otherProjects = projects.filter((item) => item.slug !== project.slug);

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

      {/* 도전 ②. 다른 프로젝트 — ProjectCard를 그대로 다시 써요 */}
      <section className="mt-16 border-t border-gray-200 pt-10">
        <h2 className="text-xl font-bold">다른 프로젝트</h2>
        <ul className="mt-4 flex flex-col gap-6 md:flex-row">
          {otherProjects.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </ul>
      </section>
    </article>
  );
}

export default ProjectDetailPage;
