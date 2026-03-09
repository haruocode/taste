import type { ProfileDto, TopArtistDto, TopTrackDto, UserMatchDto } from '@taste/shared';
import type { MatchRecord, SpotifyAccountRecord, UserRepository, UserTasteRecord } from './types.js';
import { sampleFollows, sampleMatches, sampleSpotifyAccounts, sampleTopArtists, sampleTopTracks, sampleUsers } from '../lib/sample-data.js';

class InMemoryUserRepository implements UserRepository {
  private readonly users = [...sampleUsers];
  private readonly spotifyAccounts = [...sampleSpotifyAccounts];
  private readonly topArtists = structuredClone(sampleTopArtists);
  private readonly topTracks = structuredClone(sampleTopTracks);
  private readonly follows = [...sampleFollows];
  private readonly matches = [...sampleMatches];

  async listUsers() {
    return this.users;
  }

  async getUserById(userId: string) {
    return this.users.find((user) => user.id === userId) ?? null;
  }

  async getProfile(userId: string, viewerId?: string): Promise<ProfileDto | null> {
    const taste = await this.getTasteByUserId(userId);
    if (!taste) {
      return null;
    }

    return {
      user: taste.user,
      spotifyConnected: Boolean(taste.spotifyAccount),
      topArtists: taste.topArtists,
      topTracks: taste.topTracks,
      following: viewerId ? await this.isFollowing(viewerId, userId) : undefined,
    };
  }

  async saveSpotifyAccount(account: SpotifyAccountRecord) {
    const currentIndex = this.spotifyAccounts.findIndex((item) => item.userId === account.userId);
    if (currentIndex >= 0) {
      this.spotifyAccounts[currentIndex] = account;
      return;
    }

    this.spotifyAccounts.push(account);
  }

  async replaceTopArtists(userId: string, artists: TopArtistDto[]) {
    this.topArtists[userId] = [...artists];
  }

  async replaceTopTracks(userId: string, tracks: TopTrackDto[]) {
    this.topTracks[userId] = [...tracks];
  }

  async getTasteByUserId(userId: string): Promise<UserTasteRecord | null> {
    const user = await this.getUserById(userId);
    if (!user) {
      return null;
    }

    return {
      user,
      spotifyAccount: this.spotifyAccounts.find((account) => account.userId === userId) ?? null,
      topArtists: this.topArtists[userId] ?? [],
      topTracks: this.topTracks[userId] ?? [],
    };
  }

  async listTastes(): Promise<UserTasteRecord[]> {
    return Promise.all(this.users.map((user) => this.getTasteByUserId(user.id))).then((items) =>
      items.filter((item): item is UserTasteRecord => item !== null),
    );
  }

  async saveMatches(userId: string, matches: MatchRecord[]) {
    for (let index = this.matches.length - 1; index >= 0; index -= 1) {
      if (this.matches[index]?.userId === userId) {
        this.matches.splice(index, 1);
      }
    }

    this.matches.push(...matches);
  }

  async getMatchesForUser(userId: string): Promise<UserMatchDto[]> {
    const rows = this.matches.filter((match) => match.userId === userId).sort((left, right) => right.score - left.score);

    return Promise.all(
      rows.map(async (match) => {
        const matchedUser = await this.getUserById(match.matchedUserId);
        if (!matchedUser) {
          throw new Error(`Missing matched user ${match.matchedUserId}`);
        }

        return {
          userId: match.matchedUserId,
          score: match.score,
          reasons: {
            commonArtists: match.commonArtists,
            commonTracksCount: match.commonTracksCount,
            commonGenres: match.commonGenres,
          },
          matchedUser,
        };
      }),
    );
  }

  async followUser(followerId: string, followingId: string) {
    const existing = this.follows.find(
      (follow) => follow.followerId === followerId && follow.followingId === followingId,
    );
    if (!existing && followerId !== followingId) {
      this.follows.push({ followerId, followingId, createdAt: new Date().toISOString() });
    }
  }

  async unfollowUser(followerId: string, followingId: string) {
    const index = this.follows.findIndex(
      (follow) => follow.followerId === followerId && follow.followingId === followingId,
    );
    if (index >= 0) {
      this.follows.splice(index, 1);
    }
  }

  async isFollowing(followerId: string, followingId: string) {
    return this.follows.some(
      (follow) => follow.followerId === followerId && follow.followingId === followingId,
    );
  }
}

export const createUserRepository = (): UserRepository => new InMemoryUserRepository();
