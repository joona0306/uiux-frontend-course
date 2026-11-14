// Day 24 기본 과제 정답 — 푸터 컴포넌트
// 바깥 사이트로 나가는 링크라서 Link 가 아니라 <a> 를 써요. (Link 는 내 사이트 안 이동용)
export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500">
      <p>© 2026 민지</p>
      <ul className="mt-3 flex justify-center gap-4">
        {/* TODO 1~3. target="_blank" = 새 탭, rel="noopener noreferrer" = 새 탭이 내 사이트를 건드리지 못하게 */}
        <li>
          <a
            href="https://github.com/minji"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://www.instagram.com/minji"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand"
          >
            Instagram
          </a>
        </li>
      </ul>
    </footer>
  );
}
