import { useEffect, useState } from 'react';
import { getJson } from './http';

type ParkingSpot = { id: string; label: string; available: boolean };

export function ParkingPage() {
  const [spots, setSpots] = useState<ParkingSpot[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getJson<ParkingSpot[]>('/api/parking/spots')
      .then(setSpots)
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Parking</h1>
      <ul>
        {spots.map((s) => (
          <li key={s.id}>
            {s.label} {s.available ? '(free)' : '(taken)'}
          </li>
        ))}
      </ul>
    </section>
  );
}
