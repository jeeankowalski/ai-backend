import {
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  vector,
} from 'drizzle-orm/pg-core';

export const knowledgeBase = pgTable(
  'knowledge_base',
  {
    id: uuid().primaryKey().defaultRandom(),
    content: text().notNull(),
    embeddings: vector({ dimensions: 384 }).notNull(),
    createdAt: timestamp().defaultNow().notNull(),
  },
  (table) => [
    index('embeddingIndex').using(
      'hnsw',
      table.embeddings.op('vector_cosine_ops')
    ),
  ]
);
