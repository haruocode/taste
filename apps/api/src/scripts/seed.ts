import { createUserRepository } from '../domain/repository.js';
import { syncSpotifyData } from '../services/sync.js';

const run = async () => {
  const repository = createUserRepository();
  const users = await repository.listUsers();

  for (const user of users) {
    await syncSpotifyData(repository, user.id);
  }

  console.log(`Seeded ${users.length} users into the in-memory development repository.`);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
