import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import { env, hasDatabase } from '../config/env.js';

export const createDb = () => {
  if (!hasDatabase || !env.DATABASE_URL) {
    return null;
  }

  const client = postgres(env.DATABASE_URL, { prepare: false });
  return drizzle(client);
};
