import type { ReactNode } from 'react';

export function Dialog(props: {
  open: boolean;
  title: string;
  children?: ReactNode;
  confirmLabel: string;
  isConfirming?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  if (!props.open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="dialog-title" className="dialog">
      <h2 id="dialog-title">{props.title}</h2>
      {props.children}
      <div className="dialog-actions">
        <button type="button" onClick={props.onClose}>Close</button>
        <button type="button" onClick={props.onConfirm} disabled={props.isConfirming}>
          {props.isConfirming ? 'Working…' : props.confirmLabel}
        </button>
      </div>
    </div>
  );
}
