import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
export default function Modal({
  children,
  title,
  close,
}: {
  children: React.ReactNode;
  title: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return createPortal(
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button className="close" aria-label="Закрыть" onClick={close}>
        ×
      </button>
      <article>{children}</article>
    </dialog>,
    document.body,
  );
}
