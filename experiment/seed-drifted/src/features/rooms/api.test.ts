import { describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/shared/api/client';
import { getRooms } from './api';

vi.mock('@/shared/api/client', () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

describe('getRooms', () => {
  it('returns typed rooms', async () => {
    vi.mocked(apiClient.get).mockResolvedValue([{ id: 'r1', name: 'Orion', capacity: 6, floor: '2' }]);
    await expect(getRooms()).resolves.toHaveLength(1);
  });

  it('rejects an unexpected response shape', async () => {
    vi.mocked(apiClient.get).mockResolvedValue([{ id: 'r1' }]);
    await expect(getRooms()).rejects.toThrow();
  });
});
