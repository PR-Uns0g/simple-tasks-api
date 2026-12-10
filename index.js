const { logger } = require("./src/config/logger");
const { taskEvents } = require("./src/events/taskEvents");

const { createServer } = require("./src/app");

taskEvents.on("task:created", ({ requestId, taskId }) => {
  logger.info("Task created and saved successfully.", {
    requestId,
    taskId,
  });
});

taskEvents.on("task:deleted", ({ requestId, taskId }) => {
  logger.info("Task deleted successfully", {
    requestId,
    taskId,
  });
});

taskEvents.on("task:updated", ({ requestId, taskId, fields }) => {
  logger.info("Task updated successfully", {
    requestId,
    taskId,
    fields,
  });
});

const port = Number(process.env.PORT) || 1234;
const server = createServer();

server.listen(port, () => {
  logger.info(`Server listening on http://localhost:${port}`);
});

module.exports = { server };
