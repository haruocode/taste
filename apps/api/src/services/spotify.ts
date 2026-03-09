import { randomUUID } from 'node:crypto';
import type { ConnectSpotifyResponseDto, TopArtistDto, TopTrackDto } from '@taste/shared';
import { env } from '../config/env.js';

const spotifyScope = ['user-top-read'];

export const createSpotifyAuthorizeUrl = (): ConnectSpotifyResponseDto => {
  const state = randomUUID();
  const query = new URLSearchParams({
    client_id: env.SPOTIFY_CLIENT_ID,
    response_type: 'code',
    redirect_uri: env.SPOTIFY_REDIRECT_URI,
    scope: spotifyScope.join(' '),
    state,
  });

  return {
    authorizeUrl: `https://accounts.spotify.com/authorize?${query.toString()}`,
    state,
    mocked: true,
  };
};

export const getMockSpotifySnapshot = (displayName: string): { topArtists: TopArtistDto[]; topTracks: TopTrackDto[] } => ({
  topArtists: [
    { artistId: 'fka-twigs', name: 'FKA twigs', imageUrl: null, genres: ['art pop', 'alternative r&b'], rank: 1 },
    { artistId: 'the-1975', name: 'The 1975', imageUrl: null, genres: ['indie pop', 'modern rock'], rank: 2 },
    { artistId: 'mitski', name: 'Mitski', imageUrl: null, genres: ['indie rock', 'art pop'], rank: 3 },
  ],
  topTracks: [
    { trackId: `${displayName}-caprisongs`, name: 'meta angel', artistName: 'FKA twigs', albumImageUrl: null, rank: 1 },
    { trackId: `${displayName}-the-1975`, name: 'The Sound', artistName: 'The 1975', albumImageUrl: null, rank: 2 },
    { trackId: `${displayName}-mitski`, name: 'Nobody', artistName: 'Mitski', albumImageUrl: null, rank: 3 },
  ],
});
