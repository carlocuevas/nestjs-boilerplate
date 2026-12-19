# Tests

## Purpose

Contains application-level integration and end-to-end tests.

Unit tests are maintained alongside their corresponding implementation files.

## Directory Structure

\`\`\`text
test/
├── integration/
└── e2e/
\`\`\`

## Test Types

### Unit Tests

Located beside their corresponding implementation files.

Example:

\`\`\`text
services/
├── users.service.ts
└── users.service.spec.ts
\`\`\`

Unit tests verify individual components in isolation using mocks where appropriate.

### Integration Tests

Located inside `integration/`.

These tests verify interactions between multiple components, such as services, Prisma, and PostgreSQL.

### End-to-End Tests

Located inside `e2e/`.

These tests verify complete application workflows through HTTP requests.

## Guidelines

- Use Vitest as the test runner.
- Use a dedicated testing database.
- Never run automated tests against production data.
- Keep tests independent and repeatable.
- Clean up test data when necessary.
- Avoid depending on execution order.
- Mock external services when appropriate.

## Naming Convention

- Unit tests: `*.spec.ts`
- Integration tests: `*.integration-spec.ts`
- E2E tests: `*.e2e-spec.ts`
