const statusCodes = {
  400: "BAD_REQUEST",
  401: "UNAUTHORIZED",
  403: "FORBIDDEN",
  404: "NOT_FOUND",
  409: "CONFLICT",
  413: "PAYLOAD_TOO_LARGE",
  415: "UNSUPPORTED_MEDIA_TYPE",
  422: "VALIDATION_ERROR",
  500: "INTERNAL_SERVER_ERROR",
};

function isHttpStatus(value) {
  return Number.isInteger(value) && value >= 400 && value <= 599;
}

function getStatusCode(error) {
  if (error.code === 11000) return 409;

  for (const candidate of [error.statusCode, error.status]) {
    if (isHttpStatus(candidate)) return candidate;
  }

  if (
    error.name === "ValidationError" ||
    error.name === "CastError" ||
    error.type === "entity.parse.failed"
  ) {
    return 400;
  }

  return 500;
}

function getErrorCode(error, statusCode) {
  if (typeof error.errorCode === "string") return error.errorCode;
  if (error.code === 11000) return "CONFLICT";
  if (error.type === "entity.too.large") return "PAYLOAD_TOO_LARGE";
  if (error.type === "encoding.unsupported") return "UNSUPPORTED_MEDIA_TYPE";
  if (error.type === "entity.parse.failed") return "MALFORMED_JSON";
  if (error.name === "ValidationError") return "VALIDATION_ERROR";
  if (error.name === "CastError") return "INVALID_VALUE";
  return statusCodes[statusCode] || "HTTP_ERROR";
}

function getPublicMessage(error, statusCode) {
  if (statusCode === 500) return "An unexpected server error occurred.";
  if (error.code === 11000) return "A record with that value already exists.";
  if (error.type === "entity.parse.failed") return "Malformed JSON request body.";
  if (error.type === "entity.too.large") return "Request body is too large.";
  if (error.type === "encoding.unsupported") {
    return "Request content encoding is not supported.";
  }
  return typeof error.message === "string"
    ? error.message
    : "The request could not be processed.";
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }

  const normalizedError =
    error && typeof error === "object"
      ? error
      : new Error(typeof error === "string" ? error : "Unhandled error.");
  const statusCode = getStatusCode(normalizedError);

  if (statusCode === 500) {
    console.error("ShopNest API request failed.", error);
  }

  response.status(statusCode).json({
    error: {
      code: getErrorCode(normalizedError, statusCode),
      message: getPublicMessage(normalizedError, statusCode),
      status: statusCode,
    },
  });
}
