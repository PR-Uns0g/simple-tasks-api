const { randomUUID } = require("node:crypto");
const { logger } = require("../config/logger");
const { ApiError } = require("./apiError");

function requestContext(req, res, next) {
  const headerRequestId = req.headers["x-request-id"];
  const requestId =
    typeof headerRequestId === "string" && headerRequestId.trim()
      ? headerRequestId.trim().slice(0, 128)
      : randomUUID();

  req.requestId = requestId;
  res.setHeader("x-request-id", requestId);
  return next();
}

function requestTiming(req, res, next) {
  const startedAt = process.hrtime.bigint();

  res.on("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;

    logger.info("HTTP request completed", {
      requestId: req.requestId,
      method: req.method,
      path: new URL(req.url, "http://localhost").pathname,
      statusCode: res.statusCode,
      durationMs: Math.round(durationMs),
    });
  });

  return next();
}

function allowMethods(methods) {
  return (req, res, next) => {
    if (!methods.includes(req.method)) {
      throw new ApiError(405, "Method not allowed!", {
        headers: { Allow: methods.join(", ") },
        operation: "method_not_allowed",
      });
    }

    return next();
  };
}

async function runMiddleware(middleware, req, res) {
  let index = -1;

  async function dispatch(currentIndex) {
    if (currentIndex <= index) {
      throw new Error("Middleware called next() more than once");
    }

    index = currentIndex;
    const fn = middleware[currentIndex];

    if (!fn) return;

    let nextCalled = false;
    const next = async () => {
      if (nextCalled) {
        throw new Error("Middleware called next() more than once");
      }
      nextCalled = true;
      await dispatch(currentIndex + 1);
    };

    await fn(req, res, next);
  }

  await dispatch(0);
}

module.exports = {
  allowMethods,
  requestContext,
  requestTiming,
  runMiddleware,
};
