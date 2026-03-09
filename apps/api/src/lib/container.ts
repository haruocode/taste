import type { UserRepository } from '../domain/types.js';
import { createUserRepository } from '../domain/repository.js';

export type AppContainer = {
  repository: UserRepository;
};

export const createContainer = (): AppContainer => ({
  repository: createUserRepository(),
});
