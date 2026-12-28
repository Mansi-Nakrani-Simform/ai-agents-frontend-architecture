export function Spinner() {
  return <p role="status">Loading…</p>;
}

export function ErrorState(props: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert">
      <p>{props.message}</p>
      {props.onRetry && <button type="button" onClick={props.onRetry}>Try again</button>}
    </div>
  );
}

export function EmptyState(props: { message: string }) {
  return <p className="empty">{props.message}</p>;
}
