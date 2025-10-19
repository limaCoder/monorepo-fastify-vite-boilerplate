import z from 'zod';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { getExampleById } from '@/app/functions/get-example-by-id';
import { authenticate } from '@/http/middlewares/authenticate';
import { fromNodeHeaders } from 'better-auth/node';
import { UnauthorizedError } from '@/http/errors';

const getExampleRoute: FastifyPluginAsyncZod = async app => {
  app.get(
    '/examples/:id',
    {
      onRequest: [authenticate],
      schema: {
        params: z.object({
          id: z.string(),
        }),
        response: {
          200: z.object({
            example: z.object({
              id: z.string(),
              title: z.string(),
            }),
            user: z.object({
              name: z.string(),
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

        const { id } = request.params as { id: string };

        const result = await getExampleById({ id });

        return result;
      } catch (error) {
        app.log.error('Error when fetching example:', error);

        if (error instanceof Error && error.message === 'Example not found') {
          return reply.status(404).send({ error: 'Example not found' });
        }

        return reply.status(500).send({ error: 'Failed to process the request.' });
      }
    },
  );
};

export { getExampleRoute };
