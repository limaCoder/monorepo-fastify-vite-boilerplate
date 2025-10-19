import { z } from 'zod';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';

import DOMPurify from 'isomorphic-dompurify';

import { createExample } from '@/app/functions/create-example';
import { authenticate } from '@/http/middlewares/authenticate';
import { fromNodeHeaders } from 'better-auth/node';
import { UnauthorizedError } from '@/http/errors';

const bodySchema = z.object({
  title: z.string().min(3).max(255),
});

type CreateExampleBody = z.infer<typeof bodySchema>;

export const createExampleRoute: FastifyPluginAsyncZod = async app => {
  app.post<{
    Body: CreateExampleBody;
  }>(
    '/examples',
    {
      onRequest: [authenticate],
      schema: {
        body: bodySchema,
        response: {
          201: z.object({
            example: z.object({
              id: z.string(),
              title: z.string(),
              createdAt: z.date(),
              updatedAt: z.date(),
            }),
          }),
        },
      },
    },
    async (request, reply) => {
      try {
        const session = await request.server.auth.api.getSession({
          headers: fromNodeHeaders(request.headers),
        });

        if (!session) {
          throw new UnauthorizedError();
        }

        const userId = session.user.id;

        const { title } = request.body;

        const sanitizedInput = {
          title: DOMPurify.sanitize(title),
        };

        const { example } = await createExample({
          userId,
          title: sanitizedInput?.title,
        });

        return reply.status(201).send({ example });
      } catch (error) {
        app.log.error('Error when creating example:', error);

        reply.status(500).send({ error: 'Failed to process the request.' });
      }
    },
  );
};
