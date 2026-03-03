Welcome to your new TanStack Start app! 

# Getting Started

To run this application:

```bash
pnpm install
pnpm dev
```

# Building For Production

To build this application for production:

```bash
pnpm build
```

## Testing

This project uses [Vitest](https://vitest.dev/) for testing. You can run the tests with:

```bash
pnpm test
```

## Database

Create sqlite file in root directory:

```bash
touch db.sqlite
```

Add the database name on env file:

```bash
DATABASE_URL="db.sqlite"
```

# Migrations

Create migrations with:

```bash
pnpm drizzle-kit generate
```

Run migrations with:

```bash
pnpm drizzle-kit push
```

## Using DB in components

```tsx
import { db } from '../db'
import { todos } from "../db/schema";

const todos = await db.select().from(todos)
```