import express from "express";

import { createTask, listTasks } from "./tasks.controller.ts";

const taskRouter = express.Router();

taskRouter.get("/", listTasks);
taskRouter.post("/", createTask);

export default taskRouter;