import z from 'zod';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { getExamplesByUserId } from '@/app/functions/get-examples-by-user-id';
import { authenticate } from '@/http/middlewares/authenticate';
import { sendEmailWelcome } from '@/http/middlewares/send-email-welcome';
import { fromNodeHeaders } from 'better-auth/node';
import { UnauthorizedError } from '@/http/errors';
import { paginationQuerySchema, paginationResponseSchema } from '@/app/helpers/pagination/schema';
import { PaginationQuery } from '@/app/helpers/pagination/types';

const getExamplesRoute: FastifyPluginAsyncZod = async app => {
  app.get(
    '/examples',
    {
      onRequest: [authenticate, sendEmailWelcome],
      schema: {
        querystring: paginationQuerySchema,
        response: {
          200: z.object({
            examples: z.array(
              z.object({
                id: z.string(),
                title: z.string(),
                createdAt: z.date(),
                updatedAt: z.date(),
              }),
            ),
            pagination: paginationResponseSchema.optional(),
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

        const { page, limit } = request.query as PaginationQuery;

        const result = await getExamplesByUserId({
          userId: session.user.id,
          pagination: { page, limit },
        });

        return result;
      } catch (error) {
        app.log.error('Error when searching for examples:', error);

        reply.status(500).send({ error: 'Failed to process the request.' });
      }
    },
  );
};

export { getExamplesRoute };
