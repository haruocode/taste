import type { ConnectSpotifyResponseDto, ProfileDto, UserDto, UserMatchDto } from '@taste/shared';
import { getUserId } from './session';

const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': getUserId(),
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { message?: string };
    throw new Error(body.message ?? 'Request failed');
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const api = {
  getMe: () => apiFetch<UserDto>('/me'),
  getMyProfile: () => apiFetch<ProfileDto>('/me/profile'),
  getMatches: () => apiFetch<UserMatchDto[]>('/matches'),
  getUserProfile: (userId: string) => apiFetch<ProfileDto>(`/users/${userId}`),
  connectSpotify: () => apiFetch<ConnectSpotifyResponseDto>('/auth/spotify/connect'),
  syncSpotify: () => apiFetch<{ syncedAt: string; topArtists: number; topTracks: number }>('/spotify/sync', { method: 'POST', body: '{}' }),
  followUser: (userId: string) => apiFetch<void>(`/users/${userId}/follow`, { method: 'POST' }),
  unfollowUser: (userId: string) => apiFetch<void>(`/users/${userId}/follow`, { method: 'DELETE' }),
};
