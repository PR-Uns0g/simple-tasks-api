const { logger } = require("./src/config/logger");
const { noteEvents } = require("./src/events/noteEvents");

const { createServer } = require("./src/app");

noteEvents.on("note:created", ({ requestId, noteId }) => {
  logger.info("Note created and saved successfully.", {
    requestId,
    noteId,
  });
});

noteEvents.on("note:deleted", ({ requestId, noteId }) => {
  logger.info("Note deleted successfully", {
    requestId,
    noteId,
  });
});

noteEvents.on("note:updated", ({ requestId, noteId, fields }) => {
  logger.info("Note updated successfully", {
    requestId,
    noteId,
    fields,
  });
});

const port = Number(process.env.PORT) || 1234;
const server = createServer();

server.listen(port, () => {
  logger.info(`Server listening on http://localhost:${port}`);
});

module.exports = { server };
