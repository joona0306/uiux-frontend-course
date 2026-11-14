// ===== Step 7. About 페이지 만들기 =====
// 반복되는 목록(스킬)은 배열 + map 으로 그려요.
const skills = ['Figma', '사용자 인터뷰', 'HTML/CSS', 'JavaScript', 'React', 'Tailwind CSS'];

function AboutPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold">About</h1>
      <p className="mt-4 leading-relaxed text-gray-600">
        시각 디자인을 공부하다가 "사람들이 왜 여기서 멈출까?"가 궁금해져 UX를 시작했어요.
        지금은 디자인한 화면을 직접 코드로 만들어 보며 개발자와 더 잘 이야기하는 법을 배우고 있어요.
      </p>

      <h2 className="mt-10 text-xl font-bold">할 수 있는 것</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm">
            {skill}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-bold">연락처</h2>
      <p className="mt-2 text-gray-600">minji@example.com</p>
    </section>
  );
}

export default AboutPage;
