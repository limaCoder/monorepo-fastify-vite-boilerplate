import { db } from '@example/db';
import { examples } from '@example/db/schema';

interface CreateExampleRequest {
  userId: string;
  title: string;
}

async function createExample({ userId, title }: CreateExampleRequest) {
  const [originalExample] = await db
    .insert(examples)
    .values({
      userId,
      title,
    })
    .returning();

  const { userId: removedUserId, ...example } = originalExample;

  return { example };
}

export { createExample };
