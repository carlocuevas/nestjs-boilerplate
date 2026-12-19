# Prisma

## Purpose

Contains database schema definitions and migration history.

The application uses Prisma ORM to communicate with PostgreSQL.

## Directory Structure

\`\`\`text
prisma/
├── schema.prisma
└── migrations/
\`\`\`

## Responsibilities

- Define database models.
- Define database relationships.
- Configure database schema.
- Maintain migration history.
- Track database structure changes.

## Commands

Generate Prisma Client:

\`\`\`bash
npm run db:generate
\`\`\`

Validate database schema:

\`\`\`bash
npm run db:validate
\`\`\`

Create and apply development migration:

\`\`\`bash
npm run db:migrate:dev
\`\`\`

Apply existing migrations in production:

\`\`\`bash
npm run db:migrate:deploy
\`\`\`

Check migration status:

\`\`\`bash
npm run db:migrate:status
\`\`\`

## Guidelines

- Commit migration files to version control.
- Never manually modify generated Prisma Client files.
- Review database changes before applying migrations.
- Never use development migration commands in production.
- Keep database relationships and constraints properly defined.

## Environment

The database connection string is supplied through the `DATABASE_URL` environment variable.

Never hardcode database credentials in the Prisma schema.
