// ===== Step 6. Home 페이지 만들기 =====
import { Link } from 'react-router';
import { projects } from '../data/projects.ts';
import ProjectCard from '../components/ProjectCard.tsx';

function HomePage() {
  // 대표 프로젝트 하나: 배열의 0번째 (Day 04)
  const featuredProject = projects[0];

  return (
    <>
      <section>
        <p className="text-sm font-bold text-blue-600">UI/UX DESIGNER</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
          안녕하세요, 사용자의 시간을 아끼는 디자이너 민지입니다.
        </h1>
        <p className="mt-4 text-gray-600">
          리서치로 문제를 찾고, 화면으로 풀고, 코드로 확인합니다.
        </p>
        <Link
          className="mt-6 inline-block rounded-full bg-gray-900 px-6 py-3 text-white hover:bg-gray-700"
          to="/projects"
        >
          프로젝트 보기 →
        </Link>
      </section>

      <section className="mt-16">
        <h2 className="text-xl font-bold">대표 프로젝트</h2>
        <ul className="mt-4 flex max-w-sm">
          <ProjectCard project={featuredProject} />
        </ul>
      </section>
    </>
  );
}

export default HomePage;
