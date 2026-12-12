import { createNewTask, readTasks } from "./tasks.repository.ts";
import {
  isTaskStatus,
  TaskStatus,
  type CreateTaskInput,
  type Task,
  type TaskStatusType,
} from "./tasks.types.ts";

export async function getTasks(): Promise<Task[]> {
  return readTasks();
}

export class TaskValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TaskValidationError";
  }
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const title = input.title.trim();
  if (title === "") {
    throw new TaskValidationError("A task title is required.");
  }

  let status: TaskStatusType = TaskStatus.PENDING;
  if (input.status !== undefined) {
    const normalizedStatus = input.status.trim().toLowerCase();
    if (!isTaskStatus(normalizedStatus)) {
      throw new TaskValidationError(
        "The task status should either be 'pending' or 'finished'.",
      );
    }
    status = normalizedStatus;
  }

  return createNewTask({ title, status });
}