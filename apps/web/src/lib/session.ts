const userIdKey = 'taste-user-id';

export const defaultUserId = '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c101';

export const getUserId = (): string => window.localStorage.getItem(userIdKey) ?? defaultUserId;
export const setUserId = (userId: string) => window.localStorage.setItem(userIdKey, userId);
