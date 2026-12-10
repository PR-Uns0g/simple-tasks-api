# Notes API (Express)

A learning project that rebuilds a small notes API with Express and TypeScript. The goal is to preserve the original API's behaviour from the branch `node-version` while exploring the backend architecture and tools behind it.

The Express implementation is a work in progress. The current scaffold responds to `GET /`; the API contract below describes the behavior it is intended to provide as the implementation develops.

## Goals and stack

- **TypeScript** for application code and compile-time checks.
- **Express** for HTTP routing and middleware.
- **PostgreSQL and Prisma** for persistent note storage and database access.
- **Pino** for structured logs, including request IDs and request timing.
- **Zod** for parsing and validating request data.
- **Vitest and Supertest** for unit and HTTP integration tests.

The implementation is organized around app setup, server startup, middleware, and note-related modules. The aim is to keep HTTP handling, validation, business logic, persistence, and error handling distinct and testable.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run typecheck
npm run build
npm start
```

By default, the server listens on `http://localhost:1234`. Set `PORT` in `.env` to use another port.

The API currently under development has not yet been wired to PostgreSQL. Database configuration and migrations will be documented here when they are in place.

## Planned API

The Express implementation is intended to retain these routes:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Check server health |
| `GET` | `/tasks` | List notes |
| `POST` | `/tasks` | Create a note |
| `GET` | `/tasks/:id` | Get a note |
| `PATCH` | `/tasks/:id` | Update a note's title and/or status |
| `DELETE` | `/tasks/:id` | Delete a note |

Notes have an integer `id`, a non-empty `title`, and a `status` that defaults to `"pending"`.

### Create a note

```http
POST /tasks
Content-Type: application/json

{
  "title": "Learn Express"
}
```

The title is trimmed before saving. A successful creation returns `201 Created`:

```json
{
  "status": "success",
  "message": "Created!"
}
```

### List notes

```http
GET /tasks
```

The response contains a `notes` array and a message indicating whether it contains any notes:

```json
{
  "status": "success",
  "message": "OK! Here is the list of notes.",
  "notes": [
    {
      "id": 1,
      "title": "Learn Express",
      "status": "pending"
    }
  ]
}
```

### Read, update, and delete a note

Use `/tasks/:id` to retrieve, update, or delete a note. Updates accept one or both of `title` and `status`; both must be non-empty strings when supplied.

```http
PATCH /tasks/1
Content-Type: application/json

{
  "status": "completed"
}
```

Successful reads return the note in a `note` field. Successful updates and deletions return a JSON status and message. Requests for an unknown note return `404 Not Found`.

### Errors

Errors use JSON responses with a status and message. The API is intended to return `400` for invalid request data, `404` for unknown routes or notes, and `405` for unsupported methods. Unexpected errors return `500` without exposing internal details.

## Architecture goals

- Add request IDs and measure request duration in middleware.
- Centralize error handling and keep responses consistent.
- Validate and parse input at the HTTP boundary.
- Keep route handlers thin and separate business logic from database access.
- Preserve note lifecycle events and structured request logging.
- Use Prisma with PostgreSQL while learning how its queries map to SQL.
- Compare Express routing, middleware, and error handling with the original Node.js HTTP implementation.

## Project status

- [x] TypeScript and Express application scaffold
- [ ] Reproduce the health and notes API routes
- [ ] Add PostgreSQL and Prisma persistence
- [ ] Add request ID, logging, validation, and error middleware
- [ ] Add automated tests

## Compare with the original API

The original Node.js implementation is available on the `node-version` branch.
Switch to that branch to inspect or run it:

```bash
git switch node-version
```
