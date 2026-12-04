const { jsonResponse } =
  require("../http/responses");

function healthCheck(req, res) {
  jsonResponse(res, 200, {
    status: "healthy",
    message: "OK!",
  });
}

module.exports = { healthCheck };
