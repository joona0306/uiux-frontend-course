// Day 24 기본 과제 — 푸터 컴포넌트 만들기
// 이 파일을 내 프로젝트의 components/Footer.tsx 위치에 복사한 뒤 TODO를 채우세요.

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500">
      <p>© 2026 민지</p>

      {/* TODO 1. 아래 <ul> 안에 <li> 두 개를 만들고, 각각 바깥 사이트로 가는 링크를 넣으세요. */}
      {/*   - GitHub: https://github.com/내아이디                                          */}
      {/*   - Instagram: https://www.instagram.com/내아이디                                 */}
      {/*   바깥 사이트로 가는 링크는 Link 가 아니라 <a> 를 써요.                              */}

      {/* TODO 2. 두 <a> 에 target="_blank" 와 rel="noopener noreferrer" 를 넣어 새 탭에서 열리게 하세요. */}

      {/* TODO 3. 두 <a> 에 className="hover:text-brand" 를 줘서 마우스를 올리면 브랜드 색이 되게 하세요. */}
      <ul className="mt-3 flex justify-center gap-4">

      </ul>
    </footer>
  );
}
