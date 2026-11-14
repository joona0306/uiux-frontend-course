// R01 기본 과제 정답 — 사진 크게 보기 모달
// 열림 상태(useState)와 포커스 돌려주기(useRef)가 필요하니 클라이언트 컴포넌트예요.
'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Modal from '@/components/Modal';

type ImageZoomButtonProps = {
  image: string;
  title: string;
};

export default function ImageZoomButton({ image, title }: ImageZoomButtonProps) {
  // TODO 1. 열림 상태 — 처음에는 닫혀 있어요(false). 처음 값으로 boolean 인 걸 알아서 타입을 안 적어도 돼요
  const [isOpen, setIsOpen] = useState(false);
  // TODO 2. 모달을 연 버튼을 기억할 상자 — <button> 이 들어가니 <HTMLButtonElement>, 처음엔 null
  const openButtonRef = useRef<HTMLButtonElement>(null);

  // TODO 3. 닫을 때: 상태를 false 로 + 포커스를 연 버튼으로
  //   (돌려주지 않으면 키보드 사용자는 페이지 맨 위부터 다시 Tab 해야 해요)
  function closeModal() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  return (
    <>
      {/* 사진 자체를 버튼으로 감쌌어요. 버튼 안 글자가 없으니 aria-label 로 이름을 붙여요 */}
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`${title} 사진 크게 보기`}
        className="block overflow-hidden rounded-lg"
      >
        <Image src={image} alt="" width={800} height={450} className="w-full object-cover" />
      </button>

      {/* TODO 4. Modal 에 open, onClose, title 을 넘기고 안에 큰 사진 넣기 */}
      <Modal open={isOpen} onClose={closeModal} title={title}>
        <Image src={image} alt={title} width={800} height={450} className="w-full rounded-md" />
      </Modal>
    </>
  );
}
