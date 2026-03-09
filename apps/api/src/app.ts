import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import Fastify from 'fastify';
import { z } from 'zod';
import { connectSpotifyResponseSchema, followParamsSchema, spotifySyncRequestSchema } from '@taste/shared';
import { env } from './config/env.js';
import { createContainer } from './lib/container.js';
import { requireUser, type AuthenticatedRequest } from './lib/auth.js';
import { followUser, unfollowUser } from './services/follow.js';
import { getProfileOrThrow } from './services/profile.js';
import { createSpotifyAuthorizeUrl } from './services/spotify.js';
import { syncSpotifyData } from './services/sync.js';

export const buildApp = () => {
  const app = Fastify({ logger: true });
  const container = createContainer();

  app.register(cors, { origin: env.APP_URL, credentials: true });
  app.register(sensible);

  app.get('/health', async () => ({ ok: true }));

  const spotifyConnectHandler = async () => connectSpotifyResponseSchema.parse(createSpotifyAuthorizeUrl());
  app.get('/auth/spotify/connect', spotifyConnectHandler);
  app.post('/auth/spotify/connect', spotifyConnectHandler);

  app.get('/me', { preHandler: requireUser }, async (request) => {
    const authRequest = request as AuthenticatedRequest;
    const user = await container.repository.getUserById(authRequest.userId);
    if (!user) {
      return app.httpErrors.notFound('User not found');
    }

    return user;
  });

  app.get('/me/profile', { preHandler: requireUser }, async (request) => {
    const authRequest = request as AuthenticatedRequest;
    return getProfileOrThrow(container.repository, authRequest.userId, authRequest.userId);
  });

  app.post('/spotify/sync', { preHandler: requireUser }, async (request) => {
    const authRequest = request as AuthenticatedRequest;
    const body = spotifySyncRequestSchema.parse(request.body ?? {});
    const userId = body.userId ?? authRequest.userId;
    return syncSpotifyData(container.repository, userId);
  });

  app.get('/matches', { preHandler: requireUser }, async (request) => {
    const authRequest = request as AuthenticatedRequest;
    return container.repository.getMatchesForUser(authRequest.userId);
  });

  app.get('/users/:id', { preHandler: requireUser }, async (request) => {
    const authRequest = request as AuthenticatedRequest;
    const params = followParamsSchema.parse(request.params);
    return getProfileOrThrow(container.repository, params.id, authRequest.userId);
  });

  app.post('/users/:id/follow', { preHandler: requireUser }, async (request, reply) => {
    const authRequest = request as AuthenticatedRequest;
    const params = followParamsSchema.parse(request.params);
    await followUser(container.repository, authRequest.userId, params.id);
    reply.status(204);
    return null;
  });

  app.delete('/users/:id/follow', { preHandler: requireUser }, async (request, reply) => {
    const authRequest = request as AuthenticatedRequest;
    const params = followParamsSchema.parse(request.params);
    await unfollowUser(container.repository, authRequest.userId, params.id);
    reply.status(204);
    return null;
  });

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof z.ZodError) {
      return reply.status(400).send({ message: 'Validation failed', issues: error.issues });
    }

    app.log.error(error);
    const statusCode = typeof (error as { statusCode?: unknown }).statusCode === 'number'
      ? ((error as { statusCode: number }).statusCode)
      : 500;
    return reply.status(statusCode).send({ message: error.message || 'Internal server error' });
  });

  return app;
};
