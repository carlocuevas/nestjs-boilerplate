# Database

## Purpose

Contains the application's database integration layer.

This directory manages database connectivity and provides database services to NestJS modules.

The application uses PostgreSQL as its relational database and Prisma as its ORM.

## Responsibilities

- Initialize Prisma Client.
- Manage database connection lifecycle.
- Provide Prisma Client through NestJS dependency injection.
- Centralize database-related services.
- Handle database connection initialization and disconnection.

## Expected Files

| File                | Responsibility                                      |
| ------------------- | --------------------------------------------------- |
| `prisma.module.ts`  | Registers and exports the database provider         |
| `prisma.service.ts` | Manages Prisma Client lifecycle and database access |

## Database Access

Feature modules should access PostgreSQL through PrismaService.

Example:

\`\`\`typescript
constructor(
private readonly prisma: PrismaService,
) {}
\`\`\`

## Guidelines

- Do not hardcode database credentials.
- Load connection details from environment variables.
- Avoid creating Prisma Client instances in individual services.
- Keep database connection management centralized.
- Use database transactions when multiple operations must succeed or fail together.
- Avoid exposing database implementation details through API responses.

## Important

Database schema definitions and migration history are maintained separately inside the root `prisma/` directory.

Refer to `../prisma/README.md` for database schema and migration documentation.
