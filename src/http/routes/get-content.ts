import { cosineDistance, desc, gt, sql } from 'drizzle-orm';
import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { z } from 'zod/v4';
import { db } from '../../db/connection.ts';
import { schema } from '../../db/schema/index.ts';
import { generateEmbeddings } from '../../services/gpt-oss.ts';

export const getContentWithFilter: FastifyPluginCallbackZod = (app) => {
  app.get(
    '/content',
    { schema: { querystring: z.object({ filter: z.string() }) } },
    async (request) => {
      const { filter } = request.query;

      const embeddings = await generateEmbeddings(filter);

      // const embeddingsAsString = `[${embeddings.join(',')}]`;

      const similarity = sql<number>`1 - (${cosineDistance(schema.knowledgeBase.embeddings, embeddings)})`;

      const result = await db
        .select({
          id: schema.knowledgeBase.id,
          content: schema.knowledgeBase.content,
          similarity,
        })
        .from(schema.knowledgeBase)
        .where(gt(similarity, 0.5))
        .orderBy((t) => desc(t.similarity))
        .limit(10);

      return result;
    }
  );
};
