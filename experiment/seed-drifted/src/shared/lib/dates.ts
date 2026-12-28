import { format } from 'date-fns';

export function formatDay(iso: string): string {
  return format(new Date(iso), 'EEE d MMM');
}

export function formatTimeRange(startsAt: string, endsAt: string): string {
  return `${format(new Date(startsAt), 'HH:mm')}–${format(new Date(endsAt), 'HH:mm')}`;
}
