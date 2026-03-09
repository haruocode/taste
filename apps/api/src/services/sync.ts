import type { UserRepository } from '../domain/types.js';
import { computeMatchesForUser } from './matching.js';
import { getMockSpotifySnapshot } from './spotify.js';

export const syncSpotifyData = async (repository: UserRepository, userId: string) => {
  const user = await repository.getUserById(userId);
  if (!user) {
    throw Object.assign(new Error('User not found'), { statusCode: 404 });
  }

  const snapshot = getMockSpotifySnapshot(user.displayName);

  await repository.saveSpotifyAccount({
    userId,
    spotifyUserId: `spotify-${user.username}`,
    connectedAt: new Date().toISOString(),
    scopes: ['user-top-read'],
  });

  await repository.replaceTopArtists(userId, snapshot.topArtists);
  await repository.replaceTopTracks(userId, snapshot.topTracks);

  let tastes = await repository.listTastes();
  const matches = computeMatchesForUser(userId, tastes);
  await repository.saveMatches(userId, matches);

  tastes = await repository.listTastes();

  for (const taste of tastes) {
    if (taste.user.id === userId) {
      continue;
    }

    const peerMatches = computeMatchesForUser(taste.user.id, tastes);
    await repository.saveMatches(taste.user.id, peerMatches);
  }

  return {
    syncedAt: new Date().toISOString(),
    topArtists: snapshot.topArtists.length,
    topTracks: snapshot.topTracks.length,
  };
};
