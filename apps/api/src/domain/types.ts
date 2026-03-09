import type { ProfileDto, TopArtistDto, TopTrackDto, UserDto, UserMatchDto } from '@taste/shared';

export type UserRecord = UserDto;

export type SpotifyAccountRecord = {
  userId: string;
  spotifyUserId: string;
  connectedAt: string;
  scopes: string[];
};

export type FollowRecord = {
  followerId: string;
  followingId: string;
  createdAt: string;
};

export type MatchRecord = {
  userId: string;
  matchedUserId: string;
  score: number;
  commonArtists: string[];
  commonTracksCount: number;
  commonGenres: string[];
  updatedAt: string;
};

export type UserTasteRecord = {
  user: UserRecord;
  spotifyAccount: SpotifyAccountRecord | null;
  topArtists: TopArtistDto[];
  topTracks: TopTrackDto[];
};

export type UserRepository = {
  listUsers(): Promise<UserDto[]>;
  getUserById(userId: string): Promise<UserDto | null>;
  getProfile(userId: string, viewerId?: string): Promise<ProfileDto | null>;
  saveSpotifyAccount(account: SpotifyAccountRecord): Promise<void>;
  replaceTopArtists(userId: string, artists: TopArtistDto[]): Promise<void>;
  replaceTopTracks(userId: string, tracks: TopTrackDto[]): Promise<void>;
  getTasteByUserId(userId: string): Promise<UserTasteRecord | null>;
  listTastes(): Promise<UserTasteRecord[]>;
  saveMatches(userId: string, matches: MatchRecord[]): Promise<void>;
  getMatchesForUser(userId: string): Promise<UserMatchDto[]>;
  followUser(followerId: string, followingId: string): Promise<void>;
  unfollowUser(followerId: string, followingId: string): Promise<void>;
  isFollowing(followerId: string, followingId: string): Promise<boolean>;
};
