import type { ProfileDto } from '@taste/shared';
import type { UserRepository } from '../domain/types.js';

export const getProfileOrThrow = async (
  repository: UserRepository,
  userId: string,
  viewerId?: string,
): Promise<ProfileDto> => {
  const profile = await repository.getProfile(userId, viewerId);
  if (!profile) {
    throw Object.assign(new Error('Profile not found'), { statusCode: 404 });
  }

  return profile;
};
