// ===== R01 Step 5. dialog를 여닫는 Modal 컴포넌트 =====
'use client';

import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

// 여는지 닫는지는 부모가 정해요(open). Modal 은 그 값에 맞춰 <dialog> 를 열고 닫기만 해요.
export default function Modal({ open, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // 모달마다 다른 id 를 만들어요. 한 페이지에 모달이 2개여도 id 가 겹치지 않게
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return; // 상자가 비어 있으면(null) 아무것도 안 해요
    if (open && !dialog.open) {
      dialog.showModal(); // 바깥은 못 누르게 막고, 맨 위에 띄워요
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // ===== R01 Step 6. 닫기 버튼과 Esc 닫기를 state와 맞추기 =====
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[min(90vw,28rem)] rounded-lg bg-surface p-lg text-text backdrop:bg-black/50"
    >
      <h2 id={titleId} className="text-title font-bold">
        {title}
      </h2>
      <div className="mt-sm text-body text-text-muted">{children}</div>
      {/* 닫기 버튼도 dialog 를 닫기만 해요 → close 이벤트 → onClose 한 길로 모여요 */}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        className="mt-lg rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary"
      >
        닫기
      </button>
    </dialog>
  );
}
