CREATE TABLE "knowledge_base" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"content" text NOT NULL,
	"embeddings" vector(384) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
