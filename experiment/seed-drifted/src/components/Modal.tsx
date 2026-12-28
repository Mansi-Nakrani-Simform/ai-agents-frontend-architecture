// Generic modal from the first version of the app.
import type { ReactNode } from 'react';

type Props = {
  isOpen: boolean;
  title?: string;
  children?: ReactNode;
  okText?: string;
  onOk: () => void;
  onCancel: () => void;
};

export default function Modal({ isOpen, title, children, okText = 'OK', onOk, onCancel }: Props) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal">
        {title && <h2>{title}</h2>}
        {children}
        <button onClick={onCancel}>Cancel</button>
        <button onClick={onOk}>{okText}</button>
      </div>
    </div>
  );
}
