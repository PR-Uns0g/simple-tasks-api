import express from "express";

import { listTasks } from "./tasks.controller.ts";

const taskRouter = express.Router();

taskRouter.get("/", listTasks);

export default taskRouter;