import type { Request, Response } from "express";
import {
  createTask as createTaskUseCase,
  getTasks,
  TaskValidationError,
} from "./tasks.service.ts";
import type { Task } from "./tasks.types.ts";

export async function listTasks(_req: Request, res: Response): Promise<void> {
  const tasks = await getTasks();

  res.status(200).json({
    status: "success",
    message:
      tasks.length > 0
        ? "OK! Here is the list of tasks."
        : "OK! There are no tasks yet.",
    tasks,
  });
}

export async function createTask(req: Request, res: Response): Promise<void> {
  const body: unknown = req.body;

  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body) ||
    Object.keys(body).length === 0
  ) {
    res.status(400).json({
      statusText: "Bad Request",
      message: "Missing payload",
    });
    return;
  }

  const payload = body as Record<string, unknown>;
  if (typeof payload.title !== "string") {
    res.status(400).json({
      statusText: "Bad Request",
      message: "Invalid or missing title",
    });
    return;
  }

  if (payload.status !== undefined) {
    if (typeof payload.status !== "string") {
      res.status(400).json({
        statusText: "Bad Request",
        message: "Invalid task status",
      });
      return;
    }
  }

  let newTask: Task;
  try {
    newTask = await createTaskUseCase({
      title: payload.title,
      ...(typeof payload.status === "string"
        ? { status: payload.status }
        : {}),
    });
  } catch (error) {
    if (error instanceof TaskValidationError) {
      res.status(400).json({
        statusText: "Bad Request",
        message: error.message,
      });
      return;
    }
    throw error;
  }

  res.status(201).json({
    status: "success",
    message: "Task created successfully.",
    task: newTask,
  });
}
