import { eq } from 'drizzle-orm';
import { db } from '@example/db';
import { examples, users } from '@example/db/schema';
import { Example } from '@example/db/models';

interface GetExampleByIdRequest {
  id: string;
}

async function getExampleById({ id }: GetExampleByIdRequest) {
  try {
    const example = await db
      .select({
        id: examples.id,
        title: examples.title,
        userId: examples.userId,
      })
      .from(examples)
      .where(eq(examples.id, id))
      .then(rows => rows[0]);

    if (!example) {
      throw new Error('Example not found');
    }

    const user = await db
      .select({ name: users.name })
      .from(users)
      .where(eq(users.id, example.userId))
      .then(rows => rows[0]);

    if (!user) {
      throw new Error('User not found');
    }

    const sanitizedData = example as Example;

    const { userId, ...rest } = sanitizedData;

    return { example: rest, user };
  } catch (error) {
    console.error('Error fetching example by id:', error);
    throw error;
  }
}

export { getExampleById };
