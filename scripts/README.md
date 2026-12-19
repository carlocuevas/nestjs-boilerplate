# Scripts

## Purpose

Contains automation scripts used during development, testing, building, and deployment.

## Responsibilities

- Automate build preparation.
- Copy compiled application files.
- Prepare production deployment packages.
- Perform environment checks.
- Automate repetitive development tasks.
- Execute maintenance utilities.

## Examples

- `deploy.js`
- `clean.js`
- `check-env.js`

## Guidelines

- Keep scripts focused on a single responsibility.
- Avoid hardcoding credentials.
- Never overwrite production environment files during deployment.
- Validate required paths before copying files.
- Handle script failures appropriately.
- Document required arguments and environment variables.

## Deployment

Deployment scripts should prepare the production package from the development source.

Production environment files should remain separate from compiled application artifacts.
