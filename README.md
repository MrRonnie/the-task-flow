# Taskflow

A REST API built with Express 5, TypeScript, Bun and Drizzle ORM on PostgreSQL.

## Tech stack

- Express 5 (with `cors` and `cookie-parser`)
- TypeScript, run in development with `tsx`
- Drizzle ORM and drizzle-kit for PostgreSQL
- `pg` as the PostgreSQL driver
- Biome for formatting and linting
- Bun as the package manager

## Project structure

```text
.
├── drizzle/              # Generated migrations
├── drizzle.config.ts     # drizzle-kit configuration
├── biome.json            # Biome configuration
├── src/
│   ├── config/env.ts     # Reads and validates environment variables
│   ├── db/
│   │   ├── index.ts      # Database connection
│   │   └── schema/
│   │       └── users.ts  # `users` table schema
│   ├── app.ts            # Express app and routes
│   ├── server.ts         # Server entry point
│   └── index.ts          # Script that inserts a sample user
├── .env.example          # Example environment variables
└── package.json
```

## Prerequisites

- [Bun](https://bun.sh) (check with `bun --version`)
- A running PostgreSQL database

## Setup

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env        # PowerShell: Copy-Item .env.example .env
   ```

3. Open `.env` and set your own values:

   ```env
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/taskflow
   PORT=9000
   ```

   `.env` is listed in `.gitignore` and must never be committed. Keep real passwords out of `.env.example`.

4. Generate and apply the database migrations:

   ```bash
   bun run db:generate
   bun run db:migrate
   ```

5. Start the development server:

   ```bash
   bun run dev
   ```

The server listens on `http://localhost:9000` by default. `GET /` returns a JSON response with `success: true` and a message.

## Scripts

| Script                | Description                                   |
| --------------------- | --------------------------------------------- |
| `bun run dev`         | Start the dev server with `tsx watch`         |
| `bun run db:generate` | Generate a migration from the schema          |
| `bun run db:migrate`  | Apply migrations to the database              |
| `bun run db:studio`   | Open Drizzle Studio to browse the database    |
| `bun run check`       | Run Biome format and lint checks              |
| `bun run lint`        | Run Biome lint only                           |
| `bun run format`      | Format the code with Biome                    |

## Database

The `users` table has these columns:

| Column  | Type                          |
| ------- | ----------------------------- |
| `id`    | integer, primary key, identity |
| `name`  | varchar(255), required        |
| `age`   | integer, required             |
| `email` | varchar(255), required, unique |
| `phone` | varchar(20), optional, unique |

To insert a sample user, run the migrations first and then:

```bash
bun run src/index.ts
```

The email column is unique, so running this twice with the same email will fail.
