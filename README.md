# Backend Server

## Overview

This project contains the backend application built using NestJS, TypeScript, PostgreSQL, Prisma ORM, and Zod.

The application follows a modular monolith architecture, organizing functionality into independent feature modules while maintaining a centralized application structure.

## Technology Stack

| Technology | Purpose                       |
| ---------- | ----------------------------- |
| NestJS     | Backend application framework |
| TypeScript | Programming language          |
| PostgreSQL | Relational database           |
| Prisma     | Database ORM and migrations   |
| Zod        | Runtime data validation       |
| Vitest     | Unit and integration testing  |
| Pino       | Application logging           |
| Helmet     | HTTP security headers         |

## Project Structure

| Directory / File | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `config/`        | Application configuration and environment validation |
| `database/`      | Database connection and Prisma integration           |
| `common/`        | Shared application components                        |
| `modules/`       | Feature-based application modules                    |
| `prisma/`        | Database schema and migration history                |
| `scripts/`       | Development and deployment automation                |
| `test/`          | Integration and end-to-end tests                     |
| `index.ts`       | Application entry point                              |
| `app.module.ts`  | Root NestJS module                                   |
| `.env`           | Local environment configuration                      |
| `.env.example`   | Environment variable template                        |

## Development Setup

Install dependencies:

\`\`\`bash
npm install
\`\`\`

Start the development server:

\`\`\`bash
npm run dev
\`\`\`

Build the application:

\`\`\`bash
npm run build
\`\`\`

Run tests:

\`\`\`bash
npm test
\`\`\`

## Database

The application uses PostgreSQL with Prisma ORM.

Refer to `prisma/README.md` for database schema, migration, and setup documentation.

## Environment Configuration

Environment variables are loaded through NestJS ConfigModule.

Never hardcode credentials or commit actual environment files to version control.

## Development Guidelines

- Follow the established module structure.
- Keep controllers focused on HTTP request handling.
- Keep business logic inside services.
- Use Zod schemas for runtime validation.
- Use Prisma for database operations.
- Write unit tests for business logic.
- Document significant architectural changes.
