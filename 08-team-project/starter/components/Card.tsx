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
  tag?: string; // 없으면 태그를 그리지 않아요 (Figma Boolean 속성처럼)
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
