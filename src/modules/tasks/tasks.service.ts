import { readTasks } from "./tasks.repository.ts";

export async function getTasks() {
  return readTasks();
}