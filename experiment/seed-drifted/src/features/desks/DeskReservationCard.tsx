type Props = {
  deskName: string;
  date: string;
  onCancel: () => void;
};

export function DeskReservationCard({ deskName, date, onCancel }: Props) {
  return (
    <div className="desk-card">
      <h3>{deskName}</h3>
      <p>{new Date(date).toDateString()}</p>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}
