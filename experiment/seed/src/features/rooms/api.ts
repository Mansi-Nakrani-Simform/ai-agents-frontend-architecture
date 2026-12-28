import { z } from 'zod';
import { apiClient } from '@/shared/api/client';

const RoomSchema = z.object({
  id: z.string(),
  name: z.string(),
  capacity: z.number(),
  floor: z.string(),
});
export type Room = z.infer<typeof RoomSchema>;

export async function getRooms(): Promise<Room[]> {
  return z.array(RoomSchema).parse(await apiClient.get('/rooms'));
}
