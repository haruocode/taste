import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().default(3001),
  APP_URL: z.string().url().default('http://localhost:3000'),
  DATABASE_URL: z.string().optional(),
  SPOTIFY_CLIENT_ID: z.string().default('spotify-client-id'),
  SPOTIFY_CLIENT_SECRET: z.string().default('spotify-client-secret'),
  SPOTIFY_REDIRECT_URI: z.string().url().default('http://localhost:3001/auth/spotify/callback'),
  SESSION_SECRET: z.string().default('dev-secret'),
});

export const env = envSchema.parse(process.env);
export const hasDatabase = Boolean(env.DATABASE_URL);
