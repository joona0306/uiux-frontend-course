// ===== Step 5. 개인정보 처리방침 링크 =====
// 수업용 예시 문구예요. 실제 서비스를 운영할 때는 회사·기관의 법무 검토를 받아야 해요.
// Google 애널리틱스 이용약관은 "개인정보 처리방침을 게시하고, 쿠키 사용과
// Google 애널리틱스 사용, 그리고 그것이 데이터를 어떻게 수집·처리하는지 알릴 것"을 요구해요.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '개인정보 처리방침 | 팀 프로젝트',
  description: '이 사이트의 방문 통계(Google 애널리틱스)와 쿠키 사용 안내',
};

export default function PrivacyPage() {
  return (
    <article className="flex max-w-3xl flex-col gap-md">
      <h1 className="text-heading font-bold">개인정보 처리방침</h1>
      <p className="text-body">
        이 사이트는 수업에서 만든 연습용 사이트예요. 회원 가입이나 입력 양식이 없어서 이름·이메일 같은
        개인정보를 받지 않아요.
      </p>

      <h2 className="text-title font-bold">방문 통계 (Google 애널리틱스)</h2>
      <ul className="list-disc space-y-xs pl-lg text-body">
        <li>더 나은 화면을 만들기 위해 Google 애널리틱스 4로 방문 통계를 모아요.</li>
        <li>
          모으는 것: 본 페이지, 누른 버튼(예: &quot;방문 전 확인하기&quot;), 대략적인 지역, 기기·브라우저 종류.
        </li>
        <li>Google 애널리틱스는 이를 위해 브라우저에 쿠키를 저장해요.</li>
        <li>이름·이메일·전화번호처럼 나를 알아볼 수 있는 정보는 보내지 않아요.</li>
        <li>
          쿠키는 브라우저 설정에서 지우거나 막을 수 있어요. Google이 데이터를 어떻게 쓰는지는{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline"
          >
            Google 안내 페이지
          </a>
          에서 볼 수 있어요.
        </li>
      </ul>

      <h2 className="text-title font-bold">문의</h2>
      <p className="text-body">팀 이메일: team@example.com (예시)</p>
    </article>
  );
}
