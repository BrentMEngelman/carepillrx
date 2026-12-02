import { DatabaseConnectionError } from "./db/mongoClient.js";

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

function getErrorDetails(error) {
  if (error instanceof ApiError) {
    return { status: error.status, code: error.code, message: error.message };
  }
  if (error?.code === "invalid-medication") {
    return { status: 400, code: error.code, message: error.message };
  }
  if (error instanceof DatabaseConnectionError) {
    return {
      status: 503,
      code: error.code,
      message: error.message,
    };
  }
  if (
    error?.code === 18 ||
    error?.code === 8000 ||
    error?.message?.toLowerCase().includes("authentication failed")
  ) {
    return {
      status: 503,
      code: "database-authentication-failed",
      message: "The database could not authenticate this service.",
    };
  }
  if (error?.code === 13) {
    return {
      status: 503,
      code: "database-permission-denied",
      message: "The database service account lacks required permissions.",
    };
  }
  if (error?.name?.includes("Timeout")) {
    return {
      status: 503,
      code: "database-timeout",
      message: "The database request timed out. Please try again.",
    };
  }
  if (
    error?.name?.startsWith("Mongo") ||
    error?.name === "MongoServerError"
  ) {
    return {
      status: 503,
      code: "database-unavailable",
      message: "The database is temporarily unavailable. Please try again.",
    };
  }
  if (
    error?.message?.startsWith("Missing required server environment variables:") ||
    error?.message?.startsWith("DATABASE_HOST must be") ||
    error?.message?.startsWith("DATABASE_NAME contains") ||
    error?.message?.startsWith("PORT must be")
  ) {
    return {
      status: 503,
      code: "server-configuration-error",
      message: "The medication service is missing required server configuration.",
    };
  }
  if (error instanceof SyntaxError && error.status === 400) {
    return {
      status: 400,
      code: "invalid-request",
      message: "The request body must contain valid JSON.",
    };
  }
  return {
    status: 500,
    code: "internal-error",
    message: "The request could not be completed. Please try again.",
  };
}

export function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

export function notFoundHandler(req, res, next) {
  next(new ApiError(404, "not-found", "The requested API resource was not found."));
}

export function apiErrorHandler(error, req, res, next) {
  if (res.headersSent) {
    next(error);
    return;
  }

  const details = getErrorDetails(error);
  const configurationMessage =
    details.code === "server-configuration-error" ? error.message : undefined;
  console.error("API request failed.", {
    code: details.code,
    method: req.method,
    path: req.path,
    errorName: error?.name || "Error",
    errorCode: error?.code,
    ...(configurationMessage ? { configurationMessage } : {}),
  });
  res.status(details.status).json({
    error: { code: details.code, message: details.message },
  });
}
