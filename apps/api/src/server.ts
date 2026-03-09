import { env } from './config/env.js';
import { buildApp } from './app.js';

const start = async () => {
  const app = buildApp();
  await app.listen({ port: env.API_PORT, host: '0.0.0.0' });
};

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
