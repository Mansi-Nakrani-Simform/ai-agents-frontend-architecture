import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastProvider } from '@/shared/ui';
import { RoomsPage } from '@/features/rooms/RoomsPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { MyDeskReservationsPage } from '@/features/desks/MyDeskReservationsPage';
import { ParkingPage } from '@/features/parking/ParkingPage';

const queryClient = new QueryClient();

const pages = [
  { id: 'rooms', label: 'Rooms', render: () => <RoomsPage /> },
  { id: 'desks', label: 'My desk reservations', render: () => <MyDeskReservationsPage /> },
  { id: 'parking', label: 'Parking', render: () => <ParkingPage /> },
  { id: 'profile', label: 'Profile', render: () => <ProfilePage /> },
];

export function App() {
  const [pageId, setPageId] = useState(pages[0]?.id);
  const page = pages.find((p) => p.id === pageId) ?? pages[0];

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <nav aria-label="Main">
          {pages.map((p) => (
            <button key={p.id} type="button" aria-current={p.id === pageId} onClick={() => setPageId(p.id)}>
              {p.label}
            </button>
          ))}
        </nav>
        <main>{page?.render()}</main>
      </ToastProvider>
    </QueryClientProvider>
  );
}
