import type { PostgresJsDatabase } from '@/app/helpers/orm';
import type * as schema from '@example/db/schema';

import type { AuthType } from '@example/auth';

declare module 'fastify' {
  interface FastifyInstance {
    db: PostgresJsDatabase<typeof schema>;
    auth: AuthType;
  }
}
