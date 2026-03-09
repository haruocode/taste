import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  numeric,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  username: varchar('username', { length: 32 }).notNull().unique(),
  displayName: varchar('display_name', { length: 80 }).notNull(),
  avatarUrl: text('avatar_url'),
  bio: varchar('bio', { length: 280 }),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const spotifyAccounts = pgTable('spotify_accounts', {
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).primaryKey(),
  spotifyUserId: varchar('spotify_user_id', { length: 128 }).notNull().unique(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  scopes: text('scopes').array().notNull().default([]),
  connectedAt: timestamp('connected_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const artists = pgTable('artists', {
  id: varchar('id', { length: 128 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  imageUrl: text('image_url'),
});

export const tracks = pgTable('tracks', {
  id: varchar('id', { length: 128 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  artistName: varchar('artist_name', { length: 255 }).notNull(),
  albumImageUrl: text('album_image_url'),
});

export const genres = pgTable('genres', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 120 }).notNull().unique(),
});

export const artistGenres = pgTable(
  'artist_genres',
  {
    artistId: varchar('artist_id', { length: 128 }).references(() => artists.id, { onDelete: 'cascade' }).notNull(),
    genreId: uuid('genre_id').references(() => genres.id, { onDelete: 'cascade' }).notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.artistId, table.genreId] }),
  }),
);

export const userTopArtists = pgTable(
  'user_top_artists',
  {
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    artistId: varchar('artist_id', { length: 128 }).references(() => artists.id, { onDelete: 'cascade' }).notNull(),
    rank: integer('rank').notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.userId, table.artistId] }),
    userRankIdx: uniqueIndex('user_top_artists_user_rank_idx').on(table.userId, table.rank),
  }),
);

export const userTopTracks = pgTable(
  'user_top_tracks',
  {
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    trackId: varchar('track_id', { length: 128 }).references(() => tracks.id, { onDelete: 'cascade' }).notNull(),
    rank: integer('rank').notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.userId, table.trackId] }),
    userRankIdx: uniqueIndex('user_top_tracks_user_rank_idx').on(table.userId, table.rank),
  }),
);

export const follows = pgTable(
  'follows',
  {
    followerId: uuid('follower_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    followingId: uuid('following_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.followerId, table.followingId] }),
  }),
);

export const userMatches = pgTable(
  'user_matches',
  {
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    matchedUserId: uuid('matched_user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    score: numeric('score', { precision: 5, scale: 4 }).notNull(),
    commonArtists: text('common_artists').array().notNull().default([]),
    commonTracksCount: integer('common_tracks_count').notNull().default(0),
    commonGenres: text('common_genres').array().notNull().default([]),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    explainable: boolean('explainable').notNull().default(true),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.userId, table.matchedUserId] }),
  }),
);

export const userRelations = relations(users, ({ one, many }) => ({
  spotifyAccount: one(spotifyAccounts),
  topArtists: many(userTopArtists),
  topTracks: many(userTopTracks),
  following: many(follows, { relationName: 'follows_following' }),
  followers: many(follows, { relationName: 'follows_follower' }),
  matches: many(userMatches, { relationName: 'matches_owner' }),
}));
