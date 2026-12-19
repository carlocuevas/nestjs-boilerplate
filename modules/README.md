# Modules

## Purpose

Contains the feature-based modules of the application.

Each module represents a specific business feature, capability, or domain within the application.

The application follows a feature-based modular monolith architecture, where each feature is organized independently while remaining part of a single NestJS application.

Each feature owns its respective application layers, including controllers, services, DTOs, and schemas.

## Architecture

The application follows a feature-based organization rather than a layer-based organization.

Instead of grouping all controllers, services, and models into separate root directories, each feature contains its own implementation layers.

This approach provides:

- Better separation of concerns.
- Clear ownership of business functionality.
- Easier feature maintenance.
- Reduced dependencies between unrelated features.
- Better scalability as the application grows.

## Directory Structure

Example:

```text
modules/
│
├── users/
│   ├── controllers/
│   ├── services/
│   ├── dto/
│   ├── schemas/
│   ├── models/                 # Optional
│   ├── repositories/           # Optional
│   ├── users.module.ts
│   └── README.md
│
├── auth/
│   ├── controllers/
│   ├── services/
│   ├── dto/
│   ├── schemas/
│   ├── auth.module.ts
│   └── README.md
│
└── transactions/
    ├── controllers/
    ├── services/
    ├── dto/
    ├── schemas/
    ├── models/                 # Optional
    ├── transactions.module.ts
    └── README.md
```

## Folder Responsibilities

### 1. Controllers

**Purpose:** Handle incoming HTTP requests and return appropriate HTTP responses.

Responsibilities:

- Define API endpoints.
- Handle route parameters and query parameters.
- Receive request payloads.
- Invoke the appropriate service methods.
- Apply guards, interceptors, and decorators when necessary.
- Return appropriate HTTP status codes and responses.

Naming convention:

- `users.controller.ts`
- `transactions.controller.ts`

Controllers should remain lightweight and should not contain business logic or direct database operations.

### 2. Services

**Purpose:** Contain the business logic and application operations of the feature.

Responsibilities:

- Implement business rules.
- Process application data.
- Coordinate feature-specific operations.
- Communicate with the database through the database integration layer.
- Handle application-specific workflows.
- Coordinate with other modules when necessary.

Naming convention:

- `users.service.ts`
- `transactions.service.ts`

Services should own business logic and should not depend on HTTP-specific request handling.

### 3. DTOs (Data Transfer Objects)

**Purpose:** Define the structure of data transferred between API consumers and the application.

Responsibilities:

- Define request payload structures.
- Define response structures when appropriate.
- Establish consistent API contracts.
- Separate API contracts from database models.

Examples:

- `create-user.dto.ts`
- `update-user.dto.ts`
- `user-response.dto.ts`

DTOs should represent the data expected or returned by API operations.

### 4. Schemas

**Purpose:** Define runtime validation rules using Zod.

Responsibilities:

- Validate incoming request data.
- Define reusable validation rules.
- Enforce field constraints.
- Provide TypeScript type inference.
- Ensure data meets application requirements before processing.

Examples:

- `create-user.schema.ts`
- `update-user.schema.ts`
- `create-transaction.schema.ts`

Use Zod schemas as the source of runtime validation and infer TypeScript types where appropriate.

### 5. Models (Optional)

**Purpose:** Represent domain entities and feature-specific application data structures.

Responsibilities:

- Define domain-specific entities.
- Represent business concepts.
- Define complex application-level data structures.
- Separate domain concepts from HTTP and database implementation details.

Examples:

- `user.model.ts`
- `transaction.model.ts`

**When to create:**

Create a models directory when a feature requires domain-specific structures or entities that are independent of API DTOs and database models.

**Why optional:**

Not every feature requires a separate domain model.

For simple CRUD operations, DTOs and Prisma-generated types may be sufficient.

Avoid duplicating Prisma-generated types unnecessarily.

### 6. Repositories (Optional)

**Purpose:** Abstract database access and data persistence operations.

Responsibilities:

- Encapsulate database queries.
- Provide a consistent data access interface.
- Separate persistence logic from application business logic.
- Allow the underlying database implementation to be replaced or mocked more easily.

Examples:

- `users.repository.ts`
- `transactions.repository.ts`

**When to create:**

Create a repositories directory when:

- Database queries become complex.
- Multiple services share the same data access operations.
- The feature requires a clear separation between business logic and persistence.
- You want to use repository interfaces and implementations.

**Why optional:**

For simple NestJS applications, services can communicate directly with PrismaService.

Introducing repositories for every database operation can create unnecessary abstraction and additional files.

### 7. Module Definition

**Purpose:** Register and configure the feature within the NestJS application.

Responsibilities:

- Register feature controllers.
- Register feature providers and services.
- Import required dependencies.
- Export providers when other modules need access to them.
- Define the feature's dependency boundaries.

Examples:

- `users.module.ts`
- `auth.module.ts`
- `transactions.module.ts`

Each feature must have its own NestJS module definition.

### 8. Feature README

**Purpose:** Document the specific business functionality of the feature.

Each feature should contain its own `README.md`.

Responsibilities:

- Describe the feature's purpose.
- Document its business responsibilities.
- List its API endpoints.
- Document important business rules.
- Identify dependencies on other modules.
- Document feature-specific considerations.

The feature README should describe the business functionality rather than repeat the common architectural documentation defined in this file.

## Required and Optional Folders

| Folder          | Status                                     | Reason                                  |
| --------------- | ------------------------------------------ | --------------------------------------- |
| `controllers/`  | Required for HTTP features                 | Defines HTTP endpoints                  |
| `services/`     | Required for business logic                | Contains application operations         |
| `dto/`          | Required when defining API contracts       | Defines request and response structures |
| `schemas/`      | Required when runtime validation is needed | Contains Zod validation rules           |
| `models/`       | Optional                                   | Used for domain-specific structures     |
| `repositories/` | Optional                                   | Used to abstract database operations    |
| `*.module.ts`   | Required                                   | Registers the feature in NestJS         |
| `README.md`     | Recommended                                | Documents the feature                   |

Folders should only be created when they serve an actual purpose.

Do not create empty architectural layers just to maintain a uniform directory structure.

## Registering Modules in app.module.ts

Every feature module must be registered in the root `app.module.ts` to make it part of the NestJS application.

Example:

```typescript
import { Module } from '@nestjs/common';

import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { TransactionsModule } from './modules/transactions/transactions.module';

@Module({
  imports: [UsersModule, AuthModule, TransactionsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
```

### Registration Guidelines

- Import feature modules through their module definitions.
- Register feature modules inside the root module's `imports` array.
- Avoid registering feature controllers and services directly in `app.module.ts`.
- Keep `app.module.ts` focused on assembling the application.
- Add newly created feature modules to `app.module.ts`.

### Example Feature Module

`modules/users/users.module.ts`:

```typescript
import { Module } from '@nestjs/common';

import { UsersController } from './controllers/users.controller';
import { UsersService } from './services/users.service';

@Module({
  imports: [],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

The `UsersModule` owns the registration of its controllers and services.

The root `AppModule` only needs to import `UsersModule`.

## Module Dependencies and Communication

Modules should maintain clear boundaries and avoid directly accessing another module's internal implementation.

When one module requires functionality from another module:

1. Export the required provider from the owning module.
2. Import the owning module into the consuming module.
3. Inject the exported provider through NestJS dependency injection.

Example:

If the Transactions module needs user-related functionality, it can import UsersModule and inject an exported UsersService.

Avoid circular dependencies whenever possible.

## Module Naming Convention

Use descriptive names based on business features or domains.

Examples:

| Module           | Responsibility              | API Prefix           |
| ---------------- | --------------------------- | -------------------- |
| `users/`         | User account management     | `/api/users`         |
| `auth/`          | Authentication and identity | `/api/auth`          |
| `transactions/`  | Transaction management      | `/api/transactions`  |
| `products/`      | Product management          | `/api/products`      |
| `payments/`      | Payment processing          | `/api/payments`      |
| `notifications/` | Notification management     | `/api/notifications` |

A module represents a business capability, not necessarily a single API endpoint.

A module may contain multiple controllers and multiple API endpoints.

Not every module needs to expose HTTP endpoints.

## Testing Guidelines

Unit tests should be maintained alongside their corresponding implementation files.

Example:

```text
users/
├── controllers/
│   ├── users.controller.ts
│   └── users.controller.spec.ts
│
├── services/
│   ├── users.service.ts
│   └── users.service.spec.ts
│
└── users.module.ts
```

Integration and end-to-end tests should be maintained in the root `test/` directory.

## Development Guidelines

- Organize functionality by business feature rather than technical layer.
- Keep controllers focused on HTTP request handling.
- Keep business logic inside services.
- Use DTOs to establish API contracts.
- Use Zod schemas for runtime validation.
- Use PrismaService for database operations.
- Introduce repositories only when they provide meaningful separation.
- Create domain models only when necessary.
- Avoid unnecessary duplication between DTOs, schemas, and models.
- Create folders only when the feature requires them.
- Keep feature-specific documentation inside the feature directory.
- Avoid unnecessary dependencies between modules.

## Adding a New Module

When introducing a new business feature:

1. Create a directory inside `modules/` using the feature name.
2. Create its NestJS module definition.
3. Add the required controllers and services.
4. Add DTOs and Zod schemas when needed.
5. Add domain models or repositories only when necessary.
6. Create a feature-level README.
7. Register the new module in `app.module.ts`.
8. Add appropriate unit and integration tests.

Example:

```text
modules/
└── inventory/
    ├── controllers/
    ├── services/
    ├── dto/
    ├── schemas/
    ├── inventory.module.ts
    └── README.md
```

## Important

The modules directory represents the business capabilities of the application.

Each feature should remain independently organized while following the shared architectural conventions defined in this document.

The goal is to maintain a clean, modular, and scalable backend without unnecessarily complicating the project structure.
