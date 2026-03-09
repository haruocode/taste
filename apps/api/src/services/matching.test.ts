import { describe, expect, it } from 'vitest';
import { computeMatchesForUser } from './matching.js';
import { sampleSpotifyAccounts, sampleTopArtists, sampleTopTracks, sampleUsers } from '../lib/sample-data.js';

const tastes = sampleUsers.map((user) => ({
  user,
  spotifyAccount: sampleSpotifyAccounts.find((account) => account.userId === user.id) ?? null,
  topArtists: sampleTopArtists[user.id] ?? [],
  topTracks: sampleTopTracks[user.id] ?? [],
}));

describe('computeMatchesForUser', () => {
  it('calculates explainable overlaps with weighted scoring', () => {
    const sourceUser = sampleUsers[0]!;
    const expectedUser = sampleUsers[1]!;
    const [bestMatch] = computeMatchesForUser(sourceUser.id, tastes);

    expect(bestMatch?.matchedUserId).toBe(expectedUser.id);
    expect(bestMatch?.commonArtists).toEqual(['Mitski', 'The 1975']);
    expect(bestMatch?.commonTracksCount).toBe(2);
    expect(bestMatch?.commonGenres).toContain('indie pop');
    expect(bestMatch?.score).toBeGreaterThan(0.5);
  });
});
