import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';

const headerSchema = z.object({
  'x-user-id': z.string().uuid(),
});

export type AuthenticatedRequest = FastifyRequest & {
  userId: string;
};

export const requireUser = async (request: FastifyRequest, reply: FastifyReply) => {
  const parsed = headerSchema.safeParse(request.headers);
  if (!parsed.success) {
    return reply.status(401).send({ message: 'Missing x-user-id header for MVP auth' });
  }

  (request as AuthenticatedRequest).userId = parsed.data['x-user-id'];
};
