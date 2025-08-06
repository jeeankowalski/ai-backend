# AI Backend

Backend Fastify para base de conhecimento com embeddings e busca semântica usando PostgreSQL + pgvector.

## Requisitos

- Node.js 18+
- Docker e Docker Compose
- pnpm, npm ou yarn

## Instalação

Clone o repositório e instale as dependências:

```sh
npm install
# ou
yarn
# ou
pnpm install
```

## Configuração do ambiente

Copie o arquivo `.env.example` para `.env` e ajuste as variáveis conforme necessário:

```sh
cp .env.example .env
```

## Banco de Dados

Suba o banco de dados PostgreSQL com extensão pgvector usando Docker Compose:

```sh
docker compose up -d
```

Crie a extensão `vector` (caso necessário):

```sh
docker exec -it <nome-do-container> psql -U docker -d ai-backend -c "CREATE EXTENSION IF NOT EXISTS vector;"
```

## Migrations

Gere e aplique as migrations usando o Drizzle:

```sh
npm run db:generate
npm run db:migrate
```

## Seed

Para popular a base de conhecimento com exemplos:

```sh
npm run db:seed
```

## Execução

Para rodar o servidor em modo desenvolvimento (com hot reload):

```sh
npm run dev
```

Para rodar em produção:

```sh
npm start
```

O backend estará disponível em `http://localhost:3333`.

## Testando a API

Você pode usar o arquivo [`client.http`](client.http) para testar os endpoints com o VS Code REST Client.

---

> Projeto desenvolvido com Fastify, Drizzle ORM, pgvector e outras tecnologias.
