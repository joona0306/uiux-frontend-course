// TODO 4 + 도전 과제 정답 — 태그로 거르기 + 제목 검색 (클릭·입력에 반응 → 클라이언트 컴포넌트)
// 데이터 읽기는 서버(page.tsx)가 하고, 여기는 props 로 받은 배열을 거르기만 해요. (Day 23 ProductBrowser 와 같은 나누기)
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/types';

// 서버(page.tsx)가 읽어서 넘겨 주는 데이터의 모양
type ProjectListProps = {
  projects: Project[];
};

export default function ProjectList({ projects }: ProjectListProps) {
  const [selectedTag, setSelectedTag] = useState('전체'); // 처음 값이 글자 → string (추론)
  const [searchText, setSearchText] = useState(''); // 도전 과제

  // 버튼 목록: '전체' + 모든 프로젝트의 태그 (이번 데이터는 태그가 겹치지 않아요)
  const tags = ['전체'];
  for (const project of projects) {
    for (const tag of project.tags) {
      tags.push(tag);
    }
  }

  const visibleProjects = projects.filter((project) => {
    const matchTag = selectedTag === '전체' || project.tags.includes(selectedTag);
    const matchSearch = project.title.includes(searchText.trim()); // 도전 과제
    return matchTag && matchSearch;
  });

  return (
    <>
      {/* 도전 과제: 제어 입력창 */}
      <input
        className="mt-6 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 sm:w-60"
        type="text"
        placeholder="프로젝트 이름 검색"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <nav className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-sm ${
              tag === selectedTag
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-300 bg-white hover:bg-zinc-100'
            }`}
          >
            {tag}
          </button>
        ))}
      </nav>

      <p className="mt-4 text-sm text-zinc-500">{visibleProjects.length}개 프로젝트</p>

      <ul className="mt-4 grid gap-6 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="block overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
            >
              <Image
                src={project.thumbnail}
                alt={project.title}
                width={600}
                height={400}
                className="h-40 w-full bg-zinc-200 object-cover"
              />
              <div className="p-4">
                <h2 className="font-bold">{project.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{project.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {visibleProjects.length === 0 && (
        <p className="py-10 text-center text-zinc-500">조건에 맞는 프로젝트가 없어요.</p>
      )}
    </>
  );
}
