import { eq, sql, and } from 'drizzle-orm';
import { db } from '@example/db';
import { examples } from '@example/db/schema';
import { Example } from '@example/db/models';

import { PaginationQuery } from '@/app/helpers/pagination/types';
import { paginate } from '@/app/helpers/pagination';

interface GetExamplesByUserIdRequest {
  userId: string;
  pagination?: PaginationQuery;
}

async function getExamplesByUserId({
  userId,
  pagination = { page: 1, limit: 9 },
}: GetExamplesByUserIdRequest) {
  if (pagination) {
    const baseQuery = sql`
      SELECT * FROM ${examples}
      WHERE ${examples.userId} = ${userId}
      ORDER BY ${examples.createdAt}
    `;

    const countQuery = sql`
      SELECT COUNT(*) FROM ${examples}
      WHERE ${examples.userId} = ${userId}
    `;

    const result = await paginate({
      query: pagination,
      baseQuery,
      countQuery,
      db,
    });

    const sanitizedData = result?.data?.map(example => {
      const exampleData = example as Example;

      const { userId, ...rest } = exampleData;

      return rest;
    });

    return {
      examples: sanitizedData,
      pagination: result?.pagination,
    };
  }

  const userExamples = await db
    .select()
    .from(examples)
    .where(and(eq(examples.userId, userId)))
    .orderBy(examples.createdAt);

  return { examples: userExamples };
}

export { getExamplesByUserId };
