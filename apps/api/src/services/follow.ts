import type { UserRepository } from '../domain/types.js';

export const followUser = async (repository: UserRepository, followerId: string, followingId: string) => {
  if (followerId === followingId) {
    throw Object.assign(new Error('Users cannot follow themselves'), { statusCode: 400 });
  }

  const target = await repository.getUserById(followingId);
  if (!target) {
    throw Object.assign(new Error('Target user not found'), { statusCode: 404 });
  }

  await repository.followUser(followerId, followingId);
};

export const unfollowUser = async (repository: UserRepository, followerId: string, followingId: string) => {
  await repository.unfollowUser(followerId, followingId);
};
