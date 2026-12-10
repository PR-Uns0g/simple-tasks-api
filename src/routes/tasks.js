const { readRequestBody } = require("../http/request");
const { jsonResponse } = require("../http/responses");
const {
  loadFile,
  addNewTaskRecord,
  deleteTaskRecord,
  updateTaskRecord,
} = require("../repositories/tasksRepository");
const { taskEvents } = require("../events/taskEvents");
const { ApiError } = require("../http/apiError");

async function parseRequestBody(req, operation) {
  const body = await readRequestBody(req);

  try {
    return JSON.parse(body);
  } catch {
    throw new ApiError(400, "Request body must be valid JSON.", {
      operation,
    });
  }
}

async function listOrCreateTask(req, res) {
  if (req.method === "POST") {
    const input = await parseRequestBody(req, "parse_request");

    if (
      !input ||
      typeof input !== "object" ||
      Array.isArray(input) ||
      Object.keys(input).length === 0
    ) {
      throw new ApiError(400, "Request body must be a non-empty JSON object.", {
        operation: "create_task",
      });
    }

    if (typeof input.title !== "string" || !input.title.trim()) {
      throw new ApiError(400, "Title must be a non-empty string.", {
        operation: "create_task",
      });
    }

    const tasks = await loadFile();
    const task = await addNewTaskRecord(
      tasks,
      input.title.trim(),
      req.requestId,
    );
    taskEvents.emit("task:created", {
      requestId: req.requestId,
      taskId: task.id,
    });
    jsonResponse(res, 201, {
      status: "success",
      message: "Created!",
    });
    return;
  }

  if (req.method === "GET") {
    const tasks = await loadFile();
    jsonResponse(res, 200, {
      status: "success",
      message:
        tasks.length > 0
          ? "OK! Here is the list of tasks."
          : "OK! There are no tasks yet.",
      tasks,
    });
    return;
  }
}

async function getUpdateOrDeleteTask(req, res, id) {
  if (req.method === "DELETE") {
    const tasks = await loadFile();
    const deletedTask = await deleteTaskRecord(tasks, id);

    if (!deletedTask) {
      throw new ApiError(
        404,
        `Task with id: ${id} was not found to be deleted`,
        {
          operation: "delete_task",
        },
      );
    }

    taskEvents.emit("task:deleted", {
      requestId: req.requestId,
      taskId: deletedTask.id,
    });
    jsonResponse(res, 200, { status: "success", message: "OK!" });
    return;
  }

  if (req.method === "PATCH") {
    const input = await parseRequestBody(req, "parse_request");
    const editableFields = ["title", "status"];
    const fields =
      input && typeof input === "object" && !Array.isArray(input)
        ? Object.keys(input)
        : [];

    if (
      fields.length === 0 ||
      fields.some((field) => !editableFields.includes(field))
    ) {
      throw new ApiError(
        400,
        "PATCH body must include title and/or status; these are the only editable fields.",
        { operation: "update_task" },
      );
    }

    const updates = {};
    if (Object.hasOwn(input, "title")) {
      if (typeof input.title !== "string" || !input.title.trim()) {
        throw new ApiError(400, "Title must be a non-empty string.", {
          operation: "update_task",
        });
      }
      updates.title = input.title.trim();
    }

    if (Object.hasOwn(input, "status")) {
      if (typeof input.status !== "string" || !input.status.trim()) {
        throw new ApiError(400, "Status must be a non-empty string.", {
          operation: "update_task",
        });
      }
      updates.status = input.status.trim();
    }

    const tasks = await loadFile();
    const taskBeforeUpdate = tasks.find((task) => String(task.id) === id);
    const updatedTask = await updateTaskRecord(tasks, id, updates);

    if (!updatedTask) {
      throw new ApiError(
        404,
        `Task with id: ${id} was not found to be updated`,
        {
          operation: "update_task",
        },
      );
    }

    const changedFields = Object.keys(updates).filter(
      (field) => taskBeforeUpdate[field] !== updates[field],
    );
    if (changedFields.length > 0) {
      taskEvents.emit("task:updated", {
        requestId: req.requestId,
        taskId: updatedTask.id,
        fields: changedFields,
      });
    }

    jsonResponse(res, 200, { status: "success", message: "OK!" });
    return;
  }

  if (req.method === "GET") {
    const tasks = await loadFile();
    const taskToDisplay = tasks.find((task) => String(task.id) === id);

    if (!taskToDisplay) {
      throw new ApiError(
        404,
        `Task with id: ${id} was not found in the tasks list`,
        { operation: "search_task" },
      );
    }

    jsonResponse(res, 200, {
      status: "success",
      message: "OK! Here is the task",
      task: taskToDisplay,
    });
    return;
  }
}

module.exports = { listOrCreateTask, getUpdateOrDeleteTask };
