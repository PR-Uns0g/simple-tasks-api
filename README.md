# Tasks API (Node)

A small todo/tasks API built with Node.js for learning purposes.

It uses the native `node:http` module to build a pretty simple RESTful API and stores tasks directly in a JSON file, without Express.js or other HTTP abstractions.

## Current status

The core API is implemented and usable locally:

- `GET /health` health check
- `GET`, `POST`, `PATCH`, and `DELETE` task operations
- Route parameter parsing for `/tasks/:id`
- JSON request validation with centralized API error responses
- JSON-file persistence in `.output/tasks.json`
- Request IDs, request timing, Winston logging, and task lifecycle events
- Development server restart through Node's built-in file watcher

This project does not currently include an automated test suite or a database/ORM. **Its intend is to learn Node.js with some "hardcore" implemented.**. Data is stored locally in a JSON file at `.output/tasks.json`.

## Run locally

Requirements: Node.js.

```bash
npm install
npm start
```

The server listens on `http://localhost:1234` by default. You can choose another port with the `PORT` environment variable:

```bash
PORT=3000 npm start
```

For development, Node's built-in file watcher can restart the server:

```bash
npm run dev
```

## API

### Check server health

```http
GET /health
```

### List tasks

```http
GET /tasks
```

### Create a task

```http
POST /tasks
Content-Type: application/json

{
  "title": "Learn Node.js"
}
```

### Get a task

```http
GET /tasks/:id
```

### Update a task

The `title` and `status` fields can be changed.

```http
PATCH /tasks/:id
Content-Type: application/json

{
  "status": "completed"
}
```

### Delete a task

```http
DELETE /tasks/:id
```

---

## Example requests

Open a shell and run these commands to use the API locally 👇

```bash
curl http://localhost:1234/health
curl http://localhost:1234/tasks

curl -X POST http://localhost:1234/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Do something"}'

curl -X PATCH http://localhost:1234/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

curl http://localhost:1234/tasks/1

curl -X DELETE http://localhost:1234/tasks/1
```

---

## Features

Although this API is simple, it explores Node.js concepts to show what HTTP abstractions such as Express provide (and because it is a useful learning exercise).

Implemented features:

- [x] API route parameter parser for requests like `/tasks/:taskId`.
  - Check the [`route matcher`](./src/routes/router.js);
- [x] `ApiError` class at [`src/http/apiError.js`](./src/http/apiError.js) and centralized `errorHandler()` function at [`src/http/errorHandler.js`](./src/http/errorHandler.js).
- [x] A logger built with [winston package](https://www.npmjs.com/package/winston). 
  - Check [`src/config/logger.js`](./src/config/logger.js) and its implementations throughout the code;
- [x] Native api event emitters with node's EventEmitter class. 
  - Check [`src/events/taskEvents.js`](./src/events/taskEvents.js) and its usage;
- [x] Request lifecycle middleware to time requests, generate request IDs, validate methods, and run API handlers.
  - Check [`src/http/middleware.js`](/src/http/middleware.js) and the way middlewares are used throughout the code; 

---

## Express Version

The same API was built using Express.js

To check the express implementation run the command below

```bash
git switch root
```