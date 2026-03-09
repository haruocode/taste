import { matchWeights, type TopArtistDto, type TopTrackDto } from '@taste/shared';
import type { MatchRecord, UserTasteRecord } from '../domain/types.js';

const intersect = (left: string[], right: string[]): string[] => {
  const rightSet = new Set(right.map((value) => value.toLowerCase()));
  return Array.from(new Set(left.filter((value) => rightSet.has(value.toLowerCase()))));
};

const clamp = (value: number): number => Math.max(0, Math.min(1, value));

const artistNames = (artists: TopArtistDto[]): string[] => artists.map((artist) => artist.name);
const trackNames = (tracks: TopTrackDto[]): string[] => tracks.map((track) => track.name);
const genreNames = (artists: TopArtistDto[]): string[] => artists.flatMap((artist) => artist.genres);

export const calculateMatchScore = (source: UserTasteRecord, candidate: UserTasteRecord): MatchRecord => {
  const commonArtists = intersect(artistNames(source.topArtists), artistNames(candidate.topArtists));
  const commonTrackNames = intersect(trackNames(source.topTracks), trackNames(candidate.topTracks));
  const commonGenres = intersect(genreNames(source.topArtists), genreNames(candidate.topArtists));

  const artistScore = commonArtists.length / Math.max(source.topArtists.length, candidate.topArtists.length, 1);
  const trackScore = commonTrackNames.length / Math.max(source.topTracks.length, candidate.topTracks.length, 1);
  const genreScore = commonGenres.length / Math.max(new Set(genreNames(source.topArtists)).size, new Set(genreNames(candidate.topArtists)).size, 1);

  const score = clamp(
    artistScore * matchWeights.artists +
      trackScore * matchWeights.tracks +
      genreScore * matchWeights.genres,
  );

  return {
    userId: source.user.id,
    matchedUserId: candidate.user.id,
    score: Number(score.toFixed(4)),
    commonArtists,
    commonTracksCount: commonTrackNames.length,
    commonGenres,
    updatedAt: new Date().toISOString(),
  };
};

export const computeMatchesForUser = (userId: string, tastes: UserTasteRecord[]): MatchRecord[] => {
  const source = tastes.find((taste) => taste.user.id === userId);
  if (!source) {
    return [];
  }

  return tastes
    .filter((taste) => taste.user.id !== userId)
    .map((taste) => calculateMatchScore(source, taste))
    .sort((left, right) => right.score - left.score);
};
