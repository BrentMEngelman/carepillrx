export function createMedicationApiError(status, payload, requestId) {
  const apiError = payload?.error;
  const hasApiError = typeof apiError?.code === "string";
  const code = hasApiError
    ? apiError.code
    : status === 404
      ? "api-route-not-found"
      : status >= 500
        ? "api-unavailable"
        : "invalid-api-response";
  const error = new Error(
    typeof apiError?.message === "string"
      ? apiError.message
      : "The medication service returned an unexpected response.",
  );
  error.code = code;
  error.status = status;
  if (requestId) error.requestId = requestId;
  return error;
}

export function getMedicationUserMessage(error, operation) {
  const code = typeof error?.code === "string" ? error.code : "unknown";

  if (code === "invalid-medication") return error.message;
  if (code === "not-found") {
    return operation === "load"
      ? "The medication service could not find its API route. Please try again later."
      : "That medication could not be found or may no longer be available.";
  }
  if (code.includes("unauthenticated")) {
    return "Your sign-in has expired. Sign in again to access your medication list.";
  }
  if (code === "server-configuration-error") {
    return "The medication service is not configured correctly for this deployment. Please try again later or contact support.";
  }
  if (
    code === "database-authentication-failed" ||
    code === "database-permission-denied"
  ) {
    return "The medication service could not access its database. Please try again later or contact support.";
  }
  if (code.includes("permission-denied")) {
    return "Your account could not access this medication list. Sign in again and retry.";
  }
  if (code === "database-timeout") {
    return "The medication database is taking too long to respond. Please try again.";
  }
  if (code === "database-unavailable" || code === "api-unavailable") {
    return "The medication service is temporarily unavailable. Please try again later.";
  }
  if (code === "api-route-not-found") {
    return "The medication API is not available on this deployment. Please try again later.";
  }
  if (code === "invalid-api-response") {
    return "The medication service returned an unexpected response. Please try again later.";
  }
  if (code === "network") {
    return "The medication service could not be reached. Check your connection and try again.";
  }
  if (code.includes("unavailable") || code.includes("timeout")) {
    return "We couldn't connect to your medication list. Check your connection and try again.";
  }

  const messages = {
    load: "We couldn't load your medication list. Please try again.",
    save: "We couldn't save that medication. Please review the details and try again.",
    update: "We couldn't update that medication. Please try again.",
    delete: "We couldn't remove that medication. Please try again.",
  };
  return messages[operation] || "We couldn't complete that request. Please try again.";
}
