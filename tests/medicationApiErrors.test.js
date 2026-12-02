import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createMedicationApiError,
  getMedicationUserMessage,
} from "../src/services/medications/medicationApiErrors.js";

test("non-JSON 404 responses identify a missing medication API route", () => {
  const error = createMedicationApiError(404, null, "vercel-id");

  assert.equal(error.code, "api-route-not-found");
  assert.equal(error.status, 404);
  assert.equal(error.requestId, "vercel-id");
  assert.match(getMedicationUserMessage(error, "load"), /API is not available/);
});

test("server configuration errors produce a safe, actionable user message", () => {
  const error = createMedicationApiError(503, {
    error: {
      code: "server-configuration-error",
      message: "Internal configuration details",
    },
  });

  assert.match(
    getMedicationUserMessage(error, "load"),
    /not configured correctly/,
  );
  assert.doesNotMatch(
    getMedicationUserMessage(error, "load"),
    /Internal configuration details/,
  );
});

test("database access failures are not presented as patient account permissions", () => {
  const error = createMedicationApiError(503, {
    error: {
      code: "database-permission-denied",
      message: "Internal database details",
    },
  });

  assert.match(
    getMedicationUserMessage(error, "load"),
    /could not access its database/,
  );
  assert.doesNotMatch(getMedicationUserMessage(error, "load"), /Your account/);
});

test("unexpected server responses are distinguishable from ordinary load failures", () => {
  const error = createMedicationApiError(502, null);

  assert.equal(error.code, "api-unavailable");
  assert.match(
    getMedicationUserMessage(error, "load"),
    /temporarily unavailable/,
  );
});
