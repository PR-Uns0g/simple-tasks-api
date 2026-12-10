import type { Request, Response } from "express";
import { getTasks } from "./tasks.service.ts";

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
