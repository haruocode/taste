import { describe, expect, it } from 'vitest';
import { createUserRepository } from '../domain/repository.js';
import { followUser, unfollowUser } from './follow.js';
import { sampleUsers } from '../lib/sample-data.js';

describe('follow service', () => {
  it('follows and unfollows another user', async () => {
    const repository = createUserRepository();
    const followerId = sampleUsers[2]!.id;
    const targetId = sampleUsers[1]!.id;

    await followUser(repository, followerId, targetId);
    await expect(repository.isFollowing(followerId, targetId)).resolves.toBe(true);

    await unfollowUser(repository, followerId, targetId);
    await expect(repository.isFollowing(followerId, targetId)).resolves.toBe(false);
  });
});
