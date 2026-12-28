import { Card, EmptyState, ErrorState, Spinner } from '@/shared/ui';
import { toUserMessage } from '@/shared/api/errors';
import { useRooms } from './hooks';

export function RoomsPage() {
  const rooms = useRooms();

  if (rooms.isPending) return <Spinner />;
  if (rooms.isError) return <ErrorState message={toUserMessage(rooms.error)} onRetry={() => rooms.refetch()} />;
  if (rooms.data.length === 0) return <EmptyState message="No rooms available." />;

  return (
    <section>
      <h1>Rooms</h1>
      {rooms.data.map((room) => (
        <Card key={room.id} title={room.name} subtitle={`Floor ${room.floor} · ${room.capacity} people`} />
      ))}
    </section>
  );
}
