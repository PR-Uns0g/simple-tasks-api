const http = require("node:http");

const {
  requestContext,
  requestTiming,
  runMiddleware,
} = require("./http/middleware");
const { routingMiddleware } = require("./routes/router");

const { errorHandler } = require("./http/errorHandler");

function createServer() {
  return http.createServer((req, res) => {
    void runMiddleware(
      [requestContext, requestTiming, routingMiddleware],
      req,
      res,
    ).catch((err) => errorHandler(err, req, res));
  });
}

module.exports = { createServer };
