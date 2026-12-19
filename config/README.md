# Configuration

## Overview

The `config/` directory contains application-level configuration logic.

It is responsible for validating, interpreting, and providing structured access to application configuration values obtained from environment variables.

The configuration layer ensures consistent application behavior across development, testing, and production environments.

## Responsibilities

This directory is responsible for:

- Environment variable validation using Zod.
- Defining accepted environment variables and their data types.
- Managing application configuration rules.
- Providing typed configuration-related functionality.
- Managing application feature flags when implemented.
- Centralizing configuration-related services when necessary.

## Directory Structure

```text
config/
├── env.schema.ts
├── feature-flags.service.ts
├── config.module.ts
└── README.md
```
