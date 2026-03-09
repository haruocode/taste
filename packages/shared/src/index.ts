import { z } from 'zod';

export const matchWeights = {
  artists: 0.5,
  tracks: 0.3,
  genres: 0.2,
} as const;

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  username: z.string().min(2).max(32),
  displayName: z.string().min(1).max(80),
  avatarUrl: z.string().url().nullable(),
  bio: z.string().max(280).nullable(),
});

export const spotifyAccountSchema = z.object({
  userId: z.string().uuid(),
  spotifyUserId: z.string().min(1),
  connectedAt: z.string().datetime(),
  scopes: z.array(z.string()),
});

export const topArtistSchema = z.object({
  artistId: z.string(),
  name: z.string(),
  imageUrl: z.string().url().nullable(),
  genres: z.array(z.string()),
  rank: z.number().int().positive(),
});

export const topTrackSchema = z.object({
  trackId: z.string(),
  name: z.string(),
  artistName: z.string(),
  albumImageUrl: z.string().url().nullable(),
  rank: z.number().int().positive(),
});

export const profileSchema = z.object({
  user: userSchema,
  spotifyConnected: z.boolean(),
  topArtists: z.array(topArtistSchema),
  topTracks: z.array(topTrackSchema),
  following: z.boolean().optional(),
});

export const matchReasonSchema = z.object({
  commonArtists: z.array(z.string()),
  commonTracksCount: z.number().int().nonnegative(),
  commonGenres: z.array(z.string()),
});

export const userMatchSchema = z.object({
  userId: z.string().uuid(),
  score: z.number().min(0).max(1),
  reasons: matchReasonSchema,
  matchedUser: userSchema,
});

export const spotifySyncRequestSchema = z.object({
  userId: z.string().uuid().optional(),
  forceRefresh: z.boolean().optional(),
});

export const followParamsSchema = z.object({
  id: z.string().uuid(),
});

export const connectSpotifyResponseSchema = z.object({
  authorizeUrl: z.string().url(),
  state: z.string(),
  mocked: z.boolean(),
});

export type UserDto = z.infer<typeof userSchema>;
export type SpotifyAccountDto = z.infer<typeof spotifyAccountSchema>;
export type TopArtistDto = z.infer<typeof topArtistSchema>;
export type TopTrackDto = z.infer<typeof topTrackSchema>;
export type ProfileDto = z.infer<typeof profileSchema>;
export type MatchReasonDto = z.infer<typeof matchReasonSchema>;
export type UserMatchDto = z.infer<typeof userMatchSchema>;
export type SpotifySyncRequestDto = z.infer<typeof spotifySyncRequestSchema>;
export type FollowParamsDto = z.infer<typeof followParamsSchema>;
export type ConnectSpotifyResponseDto = z.infer<typeof connectSpotifyResponseSchema>;
