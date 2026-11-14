// R01 기본 과제 — 사진 크게 보기 모달
// 이 파일을 pro-ready/components/ImageZoomButton.tsx 로 복사한 뒤 TODO 1~4 를 채우세요.
// 오늘 만든 Modal.tsx, VisitGuideButton.tsx 를 옆에 열어 두고 비교하며 쓰면 쉬워요.
// (TODO 를 채우기 전에는 setIsOpen 이 없어서 빨간 줄이 보여요. 정상이에요.)
'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Modal from '@/components/Modal';

type ImageZoomButtonProps = {
  image: string;
  title: string;
};

export default function ImageZoomButton({ image, title }: ImageZoomButtonProps) {
  // TODO 1. 열림 상태 isOpen / setIsOpen 을 useState 로 만드세요. 처음 값은 false.

  // TODO 2. 모달을 연 버튼을 붙잡을 상자 openButtonRef 를 useRef 로 만드세요.
  //   <button> 이 들어갈 상자라서 useRef<HTMLButtonElement>(null)

  // TODO 3. closeModal 함수를 만드세요.
  //   - isOpen 을 false 로
  //   - openButtonRef 에 담긴 버튼으로 포커스 돌려주기 (상자가 비어 있을 수 있으니 ?. 로)

  return (
    <>
      {/* 사진 자체가 버튼이에요. 버튼 안 글자가 없으니 aria-label 로 이름을 붙였어요.
          (안의 Image 는 꾸밈용이라 alt="" — 이름은 버튼이 이미 갖고 있어요) */}
      <button
        // TODO 2 를 했다면: 여기에 ref={openButtonRef} 를 다세요
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`${title} 사진 크게 보기`}
        className="block overflow-hidden rounded-lg"
      >
        <Image src={image} alt="" width={800} height={450} className="w-full object-cover" />
      </button>

      {/* TODO 4. <Modal> 을 쓰세요.
            open 에는 isOpen, onClose 에는 closeModal, title 에는 title 을 넘기고
            Modal 안에는 큰 사진을 넣으세요:
            <Image src={image} alt={title} width={800} height={450} className="w-full rounded-md" /> */}
    </>
  );
}
