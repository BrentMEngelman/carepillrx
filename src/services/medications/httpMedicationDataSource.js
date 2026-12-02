import { auth } from "../../firebase/client.js";
import { createMedicationApiError } from "./medicationApiErrors.js";

async function request(path, { method = "GET", body } = {}) {
  const user = auth?.currentUser;
  if (!user) {
    const error = new Error("Sign in again to manage your medication list.");
    error.code = "unauthenticated";
    throw error;
  }

  const token = await user.getIdToken();
  let response;
  try {
    response = await fetch(path, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    const error = new Error("The medication service could not be reached.");
    error.code = "network";
    throw error;
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : null;
  if (!response.ok) {
    throw createMedicationApiError(
      response.status,
      payload,
      response.headers.get("x-vercel-id"),
    );
  }
  if (!payload || typeof payload !== "object" || !("data" in payload)) {
    throw createMedicationApiError(
      response.status,
      null,
      response.headers.get("x-vercel-id"),
    );
  }
  return payload.data;
}

function getListPath(options = {}) {
  const params = new URLSearchParams();
  for (const key of [
    "limit",
    "offset",
    "search",
    "type",
    "frequency",
    "sortBy",
    "sortOrder",
  ]) {
    if (options[key] !== undefined && options[key] !== "") {
      params.set(key, String(options[key]));
    }
  }
  const query = params.toString();
  return `/api/medications${query ? `?${query}` : ""}`;
}

export const httpMedicationDataSource = Object.freeze({
  list(options) {
    return request(getListPath(options));
  },

  search(options) {
    return request(getListPath(options));
  },

  get(id) {
    return request(`/api/medications/${encodeURIComponent(id)}`);
  },

  async create(input) {
    const result = await request("/api/medications", {
      method: "POST",
      body: input,
    });
    return result.id;
  },

  async update(id, input) {
    const result = await request(
      `/api/medications/${encodeURIComponent(id)}`,
      { method: "PUT", body: input },
    );
    return result.id;
  },

  async delete(id) {
    await request(`/api/medications/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },
});
