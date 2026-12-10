import fs from "node:fs/promises";
import type { Task } from "./tasks.types.ts";

const tasksFileUrl = new URL("../../../.output/tasks.json", import.meta.url);

export async function readTasks(): Promise<Task[]> {
  let contents: string;

  try {
    contents = await fs.readFile(tasksFileUrl, "utf8");
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }

  const parsed: unknown = JSON.parse(contents);
  if (!Array.isArray(parsed) || !parsed.every(isTask)) {
    throw new Error("The tasks file must contain an array of valid tasks.");
  }

  return parsed;
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const task = value as Record<string, unknown>;
  return (
    Number.isInteger(task.id) &&
    typeof task.title === "string" &&
    typeof task.status === "string"
  );
}