# Common

## Purpose

Contains reusable application components that can be shared across multiple feature modules.

This directory is intended for cross-cutting functionality rather than feature-specific business logic.

## Directory Structure

| Directory       | Responsibility                                   |
| --------------- | ------------------------------------------------ |
| `filters/`      | Exception handling and error response formatting |
| `guards/`       | Authentication and authorization                 |
| `interceptors/` | Request and response processing                  |
| `decorators/`   | Custom NestJS decorators                         |
| `pipes/`        | Request validation and data transformation       |

## Responsibilities

- Provide reusable application utilities.
- Centralize shared HTTP-related behavior.
- Maintain consistent error handling.
- Provide reusable security and authorization components.
- Reduce unnecessary code duplication.

## Guidelines

- Only place components here when they are genuinely reusable.
- Avoid placing feature-specific business logic in this directory.
- Keep shared components independent of individual modules.
- Avoid unnecessary dependencies between shared components.

## Examples

- Global exception filters.
- Authentication guards.
- Role-based authorization decorators.
- Request logging interceptors.
- Reusable validation pipes.
