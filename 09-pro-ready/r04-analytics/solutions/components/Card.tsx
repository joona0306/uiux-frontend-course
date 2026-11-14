import Image from 'next/image';
import Link from 'next/link';

// Figma의 Card 컴포넌트 ↔ 이 컴포넌트의 props (Day 26)
//   image / tag / title / description 레이어 → image, tag, title, description
//   카드 전체를 누르면 href 로 이동합니다.
type CardProps = {
  href: string;
  image: string;
  title: string;
  description: string;
  tag?: string;
};

export default function Card({ href, image, title, description, tag }: CardProps) {
  return (
    <Link
      href={href}
      className="block overflow-hidden rounded-lg border border-border bg-surface transition-shadow hover:shadow-md"
    >
      <Image
        src={image}
        alt={title}
        width={800}
        height={450}
        // R02 Step 5 — 목록 격자: 1024px 이상 3열, 640px 이상 2열, 그보다 좁으면 1열
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-col items-start gap-xs p-md">
        {tag && (
          <span className="rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
            {tag}
          </span>
        )}
        <h2 className="text-title font-bold">{title}</h2>
        <p className="text-body text-text-muted">{description}</p>
      </div>
    </Link>
  );
}
