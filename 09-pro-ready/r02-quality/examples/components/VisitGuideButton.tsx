// ===== R01 Step 7. 상세 페이지에 모달 붙이기 =====
'use client';

import { useRef, useState } from 'react';
import Modal from '@/components/Modal';

type VisitGuideButtonProps = {
  placeName: string;
};

export default function VisitGuideButton({ placeName }: VisitGuideButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  function closeModal() {
    setIsOpen(false);
    openButtonRef.current?.focus(); // 모달을 연 버튼으로 포커스를 돌려줘요
  }

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-md border border-primary px-md py-sm text-label font-bold text-primary hover:bg-primary-subtle"
      >
        방문 전 확인하기
      </button>
      <Modal open={isOpen} onClose={closeModal} title={`${placeName} 방문 안내`}>
        <ul className="list-disc space-y-xs pl-lg">
          <li>운영 시간은 방문 전에 한 번 더 확인해 주세요.</li>
          <li>주차 공간이 좁아요. 대중교통을 추천해요.</li>
          <li>반려동물 동반은 입구에서 문의해 주세요.</li>
        </ul>
      </Modal>
    </>
  );
}
