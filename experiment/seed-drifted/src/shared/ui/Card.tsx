import type { ReactNode } from 'react';

export type CardAction = { label: string; onClick: () => void; disabled?: boolean };

export function Card(props: { title: string; subtitle?: string; children?: ReactNode; action?: CardAction }) {
  return (
    <article className="card">
      <h3>{props.title}</h3>
      {props.subtitle && <p className="card-subtitle">{props.subtitle}</p>}
      {props.children}
      {props.action && (
        <button type="button" onClick={props.action.onClick} disabled={props.action.disabled}>
          {props.action.label}
        </button>
      )}
    </article>
  );
}
