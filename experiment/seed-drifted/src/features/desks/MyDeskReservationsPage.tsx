import { useEffect, useState } from 'react';
import Modal from '../../components/Modal';
import { DeskReservationCard } from './DeskReservationCard';

type DeskReservation = { id: string; deskName: string; date: string };

export function MyDeskReservationsPage() {
  const [reservations, setReservations] = useState<DeskReservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [toCancel, setToCancel] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/desk-reservations/me', { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => {
        setReservations(data as DeskReservation[]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function cancelReservation(id: string) {
    const res = await fetch(`/api/desk-reservations/${id}`, { method: 'DELETE', credentials: 'include' });
    if (res.ok) {
      setReservations(reservations.filter((r) => r.id !== id));
    } else {
      alert('Could not cancel the reservation. Please try again.');
    }
    setToCancel(null);
  }

  if (loading) return <p>Loading...</p>;

  return (
    <section>
      <h1>My desk reservations</h1>
      {reservations.length === 0 && <p>No reservations.</p>}
      {reservations.map((r) => (
        <DeskReservationCard key={r.id} deskName={r.deskName} date={r.date} onCancel={() => setToCancel(r.id)} />
      ))}
      <Modal
        isOpen={toCancel !== null}
        title="Cancel reservation?"
        okText="Yes, cancel"
        onOk={() => toCancel && cancelReservation(toCancel)}
        onCancel={() => setToCancel(null)}
      />
    </section>
  );
}
