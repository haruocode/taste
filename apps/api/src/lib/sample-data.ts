import type { TopArtistDto, TopTrackDto } from '@taste/shared';
import type { FollowRecord, MatchRecord, SpotifyAccountRecord, UserRecord } from '../domain/types.js';

const now = new Date().toISOString();
const ava = '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c101';
const leo = '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c102';
const mia = '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c103';

export const sampleUsers: UserRecord[] = [
  {
    id: ava,
    email: 'ava@taste.app',
    username: 'ava',
    displayName: 'Ava Song',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    bio: 'Indie pop, alt rock, and playlists for rainy trains.',
  },
  {
    id: leo,
    email: 'leo@taste.app',
    username: 'leo',
    displayName: 'Leo Park',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    bio: 'Shoegaze, synth textures, and late-night club edits.',
  },
  {
    id: mia,
    email: 'mia@taste.app',
    username: 'mia',
    displayName: 'Mia Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    bio: 'Neo-soul listener with a soft spot for Japanese city pop.',
  },
];

export const sampleSpotifyAccounts: SpotifyAccountRecord[] = [
  {
    userId: ava,
    spotifyUserId: 'spotify-ava',
    connectedAt: now,
    scopes: ['user-top-read'],
  },
  {
    userId: leo,
    spotifyUserId: 'spotify-leo',
    connectedAt: now,
    scopes: ['user-top-read'],
  },
  {
    userId: mia,
    spotifyUserId: 'spotify-mia',
    connectedAt: now,
    scopes: ['user-top-read'],
  },
];

export const sampleTopArtists: Record<string, TopArtistDto[]> = {
  [ava]: [
    { artistId: 'phoebe', name: 'Phoebe Bridgers', imageUrl: null, genres: ['indie pop', 'stomp and holler'], rank: 1 },
    { artistId: 'mitski', name: 'Mitski', imageUrl: null, genres: ['indie rock', 'art pop'], rank: 2 },
    { artistId: 'the-1975', name: 'The 1975', imageUrl: null, genres: ['indie pop', 'modern rock'], rank: 3 },
  ],
  [leo]: [
    { artistId: 'the-1975', name: 'The 1975', imageUrl: null, genres: ['indie pop', 'modern rock'], rank: 1 },
    { artistId: 'slowdive', name: 'Slowdive', imageUrl: null, genres: ['shoegaze', 'dream pop'], rank: 2 },
    { artistId: 'mitski', name: 'Mitski', imageUrl: null, genres: ['indie rock', 'art pop'], rank: 3 },
  ],
  [mia]: [
    { artistId: 'lamp', name: 'Lamp', imageUrl: null, genres: ['city pop', 'japanese indie'], rank: 1 },
    { artistId: 'mitski', name: 'Mitski', imageUrl: null, genres: ['indie rock', 'art pop'], rank: 2 },
    { artistId: 'menitrust', name: 'Men I Trust', imageUrl: null, genres: ['dream pop', 'indie pop'], rank: 3 },
  ],
};

export const sampleTopTracks: Record<string, TopTrackDto[]> = {
  [ava]: [
    { trackId: 'kyoto', name: 'Kyoto', artistName: 'Phoebe Bridgers', albumImageUrl: null, rank: 1 },
    { trackId: 'the-sound', name: 'The Sound', artistName: 'The 1975', albumImageUrl: null, rank: 2 },
    { trackId: 'nobody', name: 'Nobody', artistName: 'Mitski', albumImageUrl: null, rank: 3 },
  ],
  [leo]: [
    { trackId: 'the-sound', name: 'The Sound', artistName: 'The 1975', albumImageUrl: null, rank: 1 },
    { trackId: 'alison', name: 'Alison', artistName: 'Slowdive', albumImageUrl: null, rank: 2 },
    { trackId: 'nobody', name: 'Nobody', artistName: 'Mitski', albumImageUrl: null, rank: 3 },
  ],
  [mia]: [
    { trackId: 'for-lovers', name: 'For Lovers', artistName: 'Lamp', albumImageUrl: null, rank: 1 },
    { trackId: 'nobody', name: 'Nobody', artistName: 'Mitski', albumImageUrl: null, rank: 2 },
    { trackId: 'show-me-how', name: 'Show Me How', artistName: 'Men I Trust', albumImageUrl: null, rank: 3 },
  ],
};

export const sampleFollows: FollowRecord[] = [
  {
    followerId: ava,
    followingId: leo,
    createdAt: now,
  },
];

export const sampleMatches: MatchRecord[] = [];
