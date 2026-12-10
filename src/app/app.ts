import express, { type Express, type Request, type Response } from "express";
import healthRouter from "../modules/health/health.router.ts";
import taskRouter from "../modules/tasks/tasks.router.ts";

export const app: Express = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use('/health', healthRouter);
app.use("/tasks", taskRouter);
