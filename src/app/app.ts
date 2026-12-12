import express, {
  type ErrorRequestHandler,
  type Express,
  type Request,
  type Response,
} from "express";
import healthRouter from "../modules/health/health.router.ts";
import taskRouter from "../modules/tasks/tasks.router.ts";

export const app: Express = express();

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use(express.json());
app.use('/health', healthRouter);
app.use("/tasks", taskRouter);

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status < 500
  ) {
    res.status(error.status).json({
      statusText: "Bad Request",
      message: "Invalid request.",
    });
    return;
  }

  console.error(error);
  res.status(500).json({
    statusText: "Internal Server Error",
    message: "An unexpected error occurred.",
  });
};

app.use(errorHandler);
