// Day 19 도전 과제 정답 — 소개 페이지를 Tailwind로 새로 디자인
import { Link } from 'react-router';

// 같은 모양 카드가 3개 → 데이터 배열 + map (Day 14)
const features = [
  { icon: '🚚', title: '무료 배송', text: '5만 원 이상 주문하면 배송비가 없어요.' },
  { icon: '🔄', title: '쉬운 교환', text: '받은 날부터 7일 안에 한 번 무료로 바꿀 수 있어요.' },
  { icon: '💬', title: '친절 상담', text: '평일 오전 10시부터 오후 6시까지 채팅으로 답해요.' },
];

function AboutPage() {
  return (
    // max-w-240 = 960px, mx-auto = 가운데 정렬
    <section className="mx-auto max-w-240 px-6 py-10">
      <div className="rounded-2xl bg-white p-8">
        <p className="text-xs tracking-widest text-gray-500 uppercase">About</p>
        <h2 className="mt-2 text-3xl font-bold">매일 입기 좋은 옷을 고르는 MY SHOP</h2>
        <p className="mt-4 leading-relaxed text-gray-600">
          유행보다 오래 입을 수 있는 옷을 고릅니다. 상의, 하의, 신발, 가방까지 기본에 충실한
          물건만 모았어요.
        </p>
      </div>

      {/* 모바일: 세로 쌓기 → md 이상: 가로 3칸. 자식의 flex-1 이 같은 너비를 만들어요 */}
      <ul className="mt-6 flex flex-col gap-4 md:flex-row">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="flex-1 rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-3xl">{feature.icon}</p>
            <h3 className="mt-3 font-bold">{feature.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{feature.text}</p>
          </li>
        ))}
      </ul>

      {/* Link도 className만 주면 버튼처럼 꾸밀 수 있어요. inline-block 이어야 위아래 여백이 먹어요 */}
      <Link
        className="mt-8 inline-block rounded-full bg-gray-900 px-6 py-3 text-white hover:bg-gray-700"
        to="/"
      >
        상품 보러 가기 →
      </Link>
    </section>
  );
}

export default AboutPage;
