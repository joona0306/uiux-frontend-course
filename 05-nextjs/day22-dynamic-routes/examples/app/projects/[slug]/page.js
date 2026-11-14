// ===== Step 3. 동적 라우트 폴더 만들기 =====
// 폴더 이름 [slug] → /projects/아무거나 주소가 모두 이 파일로 와요.
// ===== Step 4. slug로 프로젝트 찾기 =====
import { projects } from '@/data/projects';
// ===== Step 5. 없는 slug는 404로 =====
import { notFound } from 'next/navigation';
// ===== Step 6. next/image로 썸네일 넣기 =====
// 사진 파일은 public/images/ 에 있어요. 주소는 public 을 뺀 '/images/cafe.png' 처럼 써요.
import Image from 'next/image';
// ===== Step 7. 사진 크기 알려 주기 =====
// 아래 <Image> 의 width={600} height={400} 이 Step 7 이에요. (사진 원본 크기 600×400)

// ===== Step 12. 빌드 때 미리 만들기 =====
// "이런 slug 들이 있어요" 를 알려 주면 npm run build 때 상세 페이지를 미리 만들어 둬요.
export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// ===== Step 11. 상세 페이지 제목 만들기 =====
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  // Step 3: params 는 바로 쓸 수 없고 await 로 꺼내요
  const { slug } = await params;

  // Step 4: 주소의 slug 와 같은 slug 를 가진 프로젝트 하나 찾기
  const project = projects.find((item) => item.slug === slug);

  // Step 5: 못 찾으면(undefined) 404 화면을 보여 주고 여기서 멈춰요
  if (!project) {
    notFound();
  }

  return (
    <article>
      {/* Step 6 (width, height 두 줄은 Step 7) */}
      <Image
        src={project.thumbnail}
        alt={project.title}
        width={600}
        height={400}
        className="w-full rounded-xl bg-zinc-200"
      />
      <h1 className="mt-8 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-zinc-600">{project.summary}</p>
      <p className="mt-6 leading-7">{project.description}</p>
    </article>
  );
}
