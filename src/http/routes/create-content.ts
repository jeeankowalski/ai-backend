import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { z } from 'zod/v4';
import { db } from '../../db/connection.ts';
import { schema } from '../../db/schema/index.ts';
import { generateEmbeddings } from '../../services/gpt-oss.ts';

export const createContentRoute: FastifyPluginCallbackZod = (app) => {
  app.post(
    '/content',
    {
      schema: {
        body: z.object({
          content: z.string().min(1),
        }),
      },
    },
    async (request, reply) => {
      const { content } = request.body;

      const embeddings = await generateEmbeddings(content);

      // const embeddingsAsString = `[${embeddings.join(',')}]`;

      const result = await db
        .insert(schema.knowledgeBase)
        .values({ content, embeddings })
        .returning();

      const data = result[0];

      if (!data) {
        throw new Error('Erro ao salvar conteúdo.');
      }

      return reply.status(201).send({ contentId: data.id });
    }
  );
};
