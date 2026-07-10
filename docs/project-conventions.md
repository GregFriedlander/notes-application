# Project Conventions

## Repository structure

- `app/` contains the Nx workspace and all application source code.
- `docs/` contains architecture notes, feature definitions, and decisions.
- Angular and NestJS live in the same Nx workspace but remain separate deployable applications.

## Application names

- `notes` — Angular frontend
- `api` — NestJS backend

## Architecture

- Start as a modular monolith.
- Use REST between Angular and NestJS.
- Use feature-based organization.
- Do not create Nx libraries until code is genuinely shared or a feature boundary needs enforcement.
- Do not add abstractions before a second concrete use case exists.

## Git workflow

- `main` should always be in a working state.
- Use short-lived feature branches for meaningful features.
- Small setup changes may be committed directly to `main` while the project has one developer.

## Commit messages

Use Conventional Commit prefixes:

- `feat:` new functionality
- `fix:` bug fix
- `chore:` tooling or maintenance
- `docs:` documentation
- `refactor:` internal code restructuring
- `test:` test changes

Examples:

- `feat: add session note form`
- `fix: prevent finalized note editing`
- `chore: add NestJS application`

## Frontend organization

- Use standalone Angular components.
- Use signals for local synchronous UI state.
- Use RxJS for asynchronous streams, cancellation, and event coordination.
- Introduce SignalStore when a feature has meaningful shared state.
- Keep components focused on presentation and user interaction.
- Keep HTTP access behind dedicated API services.

## Backend organization

- Organize NestJS by domain feature.
- Controllers handle HTTP concerns.
- Services contain application and domain logic.
- Database access stays out of controllers.
- Authorization must always be enforced by the backend.

## Testing

- Vitest for unit tests.
- Playwright for end-to-end tests.
- Add tests around meaningful behavior rather than generated boilerplate.
