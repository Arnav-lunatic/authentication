# authentication

Small Node.js + Express authentication example using Drizzle ORM and PostgreSQL.

## Project layout

- [index.js](index.js) — app entry; mounts the router as [`userRouter`](index.js).
- [router/auth.router.js](router/auth.router.js) — auth routes; exports default [`router`](router/auth.router.js).
- [db/index.js](db/index.js) — Drizzle DB client export (`[`db`](db/index.js)`).
- [db/schema.js](db/schema.js) — DB schema; defines [`usersTable`](db/schema.js) and [`userSessions`](db/schema.js).
- [drizzle.config.js](drizzle.config.js) — Drizzle config for migrations.
- [compose.yaml](compose.yaml) — Docker Compose service for Postgres.
- [package.json](package.json) — scripts and dependencies.
- [.env](.env) — environment file (gitignored; see [.gitignore](.gitignore)).

## Requirements

- Node 18+
- pnpm (project uses pnpm as package manager)
- PostgreSQL (local, Docker, or remote). Set DATABASE_URL in your `.env`.

## Quick start

1. Install deps:
   ```sh
   pnpm install
   ```

2. Start Postgres (Docker):
   ```sh
   docker compose -f compose.yaml up -d
   ```
   The Compose file is [compose.yaml](compose.yaml).

3. Create `.env` with DATABASE_URL (example):
   ```
   DATABASE_URL=postgres://damn:password@localhost:5432/postgres_db
   ```

4. Push schema with Drizzle (optional):
   ```sh
   pnpm dlx drizzle-kit push
   ```
   (Uses [drizzle.config.js](drizzle.config.js).)

5. Run app:
   ```sh
   pnpm start
   # or during development
   pnpm run dev
   ```

## API

Base path: /user (see [router/auth.router.js](router/auth.router.js))

- POST /user/signup
  - Body: { "name": "...", "email": "...", "password": "..." }
  - Creates a user (password is salted & HMAC-SHA256 hashed).
  - Response: { status: "success", data: { userId } }

- POST /user/login
  - Body: { "email": "...", "password": "..." }
  - Validates password and creates a session in [`userSessions`](db/schema.js).
  - Response: { status: "success", session: "<session-id>" }

- GET /user
  - Header: `session-id: <session-id>`
  - Returns user info joined from [`userSessions`](db/schema.js) and [`usersTable`](db/schema.js).

Example curl (login):
```sh
curl -X POST http://localhost:8000/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"secret"}'
```

Example curl (authenticated request):
```sh
curl http://localhost:8000/user -H "session-id: <session-id>"
```

## Notes & security

- Passwords are salted using `crypto.randomBytes` and hashed with HMAC-SHA256 (see [router/auth.router.js](router/auth.router.js)).
- Sessions are stored in the database table defined as [`userSessions`](db/schema.js).
- `.env` is gitignored (see [.gitignore](.gitignore)); never commit secrets.

## Useful files & symbols

- [index.js](index.js) (`[`userRouter`](index.js)`)
- [router/auth.router.js](router/auth.router.js) (`[`router`](router/auth.router.js)`)
- [db/index.js](db/index.js) (`[`db`](db/index.js)`)
- [db/schema.js](db/schema.js) (`[`usersTable`](db/schema.js)`, `[`userSessions`](db/schema.js)`)
- [drizzle.config.js](drizzle.config.js)
- [compose.yaml](compose.yaml)
- [package.json](package.json)
- [.gitignore](.gitignore)

```// filepath: /home/luna/code-playground/practice/Backend nodejs/11authentication/README.md
# 11authentication

Small Node.js + Express authentication example using Drizzle ORM and PostgreSQL.

## Project layout

- [index.js](index.js) — app entry; mounts the router as [`userRouter`](index.js).
- [router/auth.router.js](router/auth.router.js) — auth routes; exports default [`router`](router/auth.router.js).
- [db/index.js](db/index.js) — Drizzle DB client export (`[`db`](db/index.js)`).
- [db/schema.js](db/schema.js) — DB schema; defines [`usersTable`](db/schema.js) and [`userSessions`](db/schema.js).
- [drizzle.config.js](drizzle.config.js) — Drizzle config for migrations.
- [compose.yaml](compose.yaml) — Docker Compose service for Postgres.
- [package.json](package.json) — scripts and dependencies.
- [.env](.env) — environment file (gitignored; see [.gitignore](.gitignore)).

## Requirements

- Node 18+
- pnpm (project uses pnpm as package manager)
- PostgreSQL (local, Docker, or remote). Set DATABASE_URL in your `.env`.

## Quick start

1. Install deps:
   ```sh
   pnpm install
   ```

2. Start Postgres (Docker):
   ```sh
   docker compose -f compose.yaml up -d
   ```
   The Compose file is [compose.yaml](compose.yaml).

3. Create `.env` with DATABASE_URL (example):
   ```
   DATABASE_URL=postgres://damn:password@localhost:5432/postgres_db
   ```

4. Push schema with Drizzle (optional):
   ```sh
   pnpm dlx drizzle-kit push
   ```
   (Uses [drizzle.config.js](drizzle.config.js).)

5. Run app:
   ```sh
   pnpm start
   # or during development
   pnpm run dev
   ```

## API

Base path: /user (see [router/auth.router.js](router/auth.router.js))

- POST /user/signup
  - Body: { "name": "...", "email": "...", "password": "..." }
  - Creates a user (password is salted & HMAC-SHA256 hashed).
  - Response: { status: "success", data: { userId } }

- POST /user/login
  - Body: { "email": "...", "password": "..." }
  - Validates password and creates a session in [`userSessions`](db/schema.js).
  - Response: { status: "success", session: "<session-id>" }

- GET /user
  - Header: `session-id: <session-id>`
  - Returns user info joined from [`userSessions`](db/schema.js) and [`usersTable`](db/schema.js).

Example curl (login):
```sh
curl -X POST http://localhost:8000/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"secret"}'
```

Example curl (authenticated request):
```sh
curl http://localhost:8000/user -H "session-id: <session-id>"
```

## Notes & security

- Passwords are salted using `crypto.randomBytes` and hashed with HMAC-SHA256 (see [router/auth.router.js](router/auth.router.js)).
- Sessions are stored in the database table defined as [`userSessions`](db/schema.js).
- `.env` is gitignored (see [.gitignore](.gitignore)); never commit secrets.

## Useful files & symbols

- [index.js](index.js) (`[`userRouter`](index.js)`)
- [router/auth.router.js](router/auth.router.js) (`[`router`](router/auth.router.js)`)
- [db/index.js](db/index.js) (`[`db`](db/index.js)`)
- [db/schema.js](db/schema.js) (`[`usersTable`](db/schema.js)`, `[`userSessions`](db/schema.js)`)
- [drizzle.config.js](drizzle.config.js)
- [compose.yaml](compose.yaml)
- [package.json](package.json)
- [.gitignore](.gitignore)
