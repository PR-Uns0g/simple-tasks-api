const { runMiddleware, allowMethods } = require("../http/middleware");

const { ApiError } = require("../http/apiError");

const { listOrCreateTask, getUpdateOrDeleteTask } = require("./tasks");
const { healthCheck } = require("./health");

const routes = [
  {
    pattern: /^\/health$/,
    methods: ["GET"],
    handler: healthCheck,
  },
  {
    pattern: /^\/tasks$/,
    methods: ["GET", "POST"],
    handler: (req, res) => listOrCreateTask(req, res),
  },
  {
    pattern: /^\/tasks\/([^/]+)$/,
    methods: ["GET", "DELETE", "PATCH"],
    handler: (req, res, match) =>
      getUpdateOrDeleteTask(req, res, match[1]),
  },
];

async function routingMiddleware(req, res, next) {
  const pathname = new URL(req.url, "http://localhost").pathname;
  
  let routeMatch;
  const route = routes.find((candidate) => {
    routeMatch = pathname.match(candidate.pattern);
    return routeMatch;
  });

  if (!route) {
    throw new ApiError(404, "Not found!", {
      operation: "route_not_found",
    });
  }

  await runMiddleware(
    [
      allowMethods(route.methods),
      async (req, res, nextRouteMiddleware) => {
        await route.handler(req, res, routeMatch);
        await nextRouteMiddleware();
      },
    ],
    req,
    res,
  );

  await next();
}

module.exports = { routingMiddleware };