# Backend conventions

**There is no backend yet.** These rules are written ahead, for when one is needed. The shared
rules are in [common.md](common.md).

## Before adding one

The site is static, and a static site is easier to host and maintain. Add a backend only for
something the browser cannot do safely, such as sending a contact form with a secret key.

- Prefer a serverless function or a hosted service over a server that has to be maintained.
- Do not add a database until there is data that must be stored.
- The framework, host and database are not chosen. Ask the owner, then record the choice here
  and in `AGENTS.md`.

## Structure

Backend code goes in `server/` at the repository root, unless the chosen host requires another
folder. Never import it from `src/`; shared types are the only exception, through `import type`.

- **Routes** read the request, call a service and return the response.
- **Services** hold the logic and know nothing about HTTP.
- **Data access** is the only layer that talks to a database.

## API

- Use plural nouns in lowercase kebab-case under `/api`, such as `POST /api/messages`.
- Use the HTTP method for the action: `GET` reads, `POST` creates, `PATCH` updates, `DELETE` removes.
- Send and receive JSON with camelCase keys, and dates as ISO 8601 in UTC.
- Return a fitting status: `200`, `201`, `400` for invalid input, `401`, `403`, `404`,
  `429` for too many requests, `500` for a server fault.
- Give every error the same shape:

```json
{ "error": { "code": "INVALID_EMAIL", "message": "Enter a valid email address." } }
```

## Validation and errors

- Validate all input on the server, even when the frontend already does.
- Never send stack traces or internal details to the client. Log them on the server.
- Do not swallow errors. Handle them or let them reach one central handler.

## Security

- Read secrets from environment variables on the server only.
- Never give a secret a `VITE_` prefix: Vite puts those variables in the public bundle.
- Allow only the site's own origins in CORS.
- Rate-limit public endpoints, especially any that send email.
- Use parameterized queries. Never build SQL from input strings.
- Do not log passwords, tokens or personal data.

## Database

- Change the schema only through migration files kept in Git.
- Name tables and columns in snake_case, with plural table names.
- Give each table a primary key and a `created_at` column.

## Testing

Test services and validation, including the failure cases. Choose the test runner together with
the framework.
