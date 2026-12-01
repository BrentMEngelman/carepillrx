const BASE_URL = "https://api.fda.gov";
const CACHE_TTL_MS = 60_000;
const MAX_CACHE_ENTRIES = 100;
const MIN_REQUEST_INTERVAL_MS = 250;
const REQUEST_TIMEOUT_MS = 12_000;
const MAX_ATTEMPTS = 3;
const API_KEY = import.meta.env?.VITE_OPENFDA_API_KEY?.trim() || "";

const responseCache = new Map();
const inFlightRequests = new Map();
let requestQueue = Promise.resolve();
let lastRequestStartedAt = 0;

export class OpenFDAError extends Error {
  constructor(code, message, status = null, retryAfterMs = null) {
    super(message);
    this.name = "OpenFDAError";
    this.code = code;
    this.status = status;
    this.retryAfterMs = retryAfterMs;
  }
}

const FRIENDLY_MESSAGES = {
  unavailable: "FDA data is temporarily unavailable. Please try again later.",
  network: "Could not reach FDA data. Check your connection and try again.",
  timeout: "The FDA data request took too long. Please try again.",
  rate_limit: "The FDA data service is receiving too many requests. Wait a moment and try again.",
  invalid_search: "Some search filters are not valid for this FDA dataset. Adjust the search and try again.",
  unknown: "FDA data could not be loaded. Please try again.",
};

export function getOpenFDAErrorMessage(error) {
  if (error?.code === "aborted") return "";
  if (error?.code === "invalid_search" && error.message) return error.message;
  return FRIENDLY_MESSAGES[error?.code] || FRIENDLY_MESSAGES.unknown;
}

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function waitForRequestSlot() {
  const turn = requestQueue.then(async () => {
    const wait = Math.max(
      0,
      MIN_REQUEST_INTERVAL_MS - (Date.now() - lastRequestStartedAt),
    );
    if (wait > 0) await sleep(wait);
    lastRequestStartedAt = Date.now();
  });

  requestQueue = turn.catch(() => {});
  return turn;
}

function buildUrl(endpoint, query) {
  const path = endpoint.replace(/^\/+|\/+$/g, "");
  const url = new URL(`${BASE_URL}/${path}.json`);
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  }

  if (API_KEY) params.set("api_key", API_KEY);
  url.search = params.toString();
  return url;
}

function cacheResponse(key, value) {
  responseCache.delete(key);
  responseCache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
  if (responseCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    responseCache.delete(oldestKey);
  }
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    throw new OpenFDAError(
      "unavailable",
      "FDA returned an unreadable response.",
      response.status,
    );
  }
}

function getRetryDelay(response, attempt) {
  const retryAfter = response.headers.get("Retry-After");
  const seconds = Number(retryAfter);
  if (Number.isFinite(seconds) && seconds > 0) {
    return Math.min(seconds * 1000, 5_000);
  }
  if (retryAfter) {
    const retryAt = Date.parse(retryAfter);
    if (!Number.isNaN(retryAt)) {
      return Math.min(Math.max(0, retryAt - Date.now()), 5_000);
    }
  }
  return 300 * 2 ** attempt;
}

async function fetchAttempt(url, externalSignal) {
  const controller = new AbortController();
  let timedOut = false;
  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);
  const abortExternalRequest = () => controller.abort();

  if (externalSignal?.aborted) controller.abort();
  else externalSignal?.addEventListener("abort", abortExternalRequest, { once: true });

  try {
    await waitForRequestSlot();
    const response = await fetch(url, { signal: controller.signal });

    if (response.status === 404) {
      return {
        data: [],
        total: 0,
        limit: Number(url.searchParams.get("limit")) || 0,
        skip: Number(url.searchParams.get("skip")) || 0,
        lastUpdated: null,
      };
    }

    if (!response.ok) {
      const code =
        response.status === 429
          ? "rate_limit"
          : response.status >= 500
            ? "unavailable"
            : "invalid_search";
      const body = await readJson(response).catch(() => null);
      throw new OpenFDAError(
        code,
        code === "invalid_search"
          ? FRIENDLY_MESSAGES.invalid_search
          : body?.error?.message || response.statusText,
        response.status,
        getRetryDelay(response, 0),
      );
    }

    const body = await readJson(response);
    const results = Array.isArray(body.results) ? body.results : [];
    const meta = body.meta?.results || {};

    return {
      data: results,
      total: Number.isFinite(Number(meta.total))
        ? Number(meta.total)
        : results.length,
      limit: Number(meta.limit) || results.length,
      skip: Number(meta.skip) || 0,
      lastUpdated: body.meta?.last_updated || null,
    };
  } catch (error) {
    if (externalSignal?.aborted) {
      throw new OpenFDAError("aborted", "The request was cancelled.");
    }
    if (timedOut) {
      throw new OpenFDAError("timeout", "The FDA request timed out.");
    }
    if (error instanceof OpenFDAError) throw error;
    throw new OpenFDAError("network", error?.message || "Network request failed.");
  } finally {
    clearTimeout(timeoutId);
    externalSignal?.removeEventListener("abort", abortExternalRequest);
  }
}

async function fetchWithRetry(url, signal) {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      return await fetchAttempt(url, signal);
    } catch (error) {
      const retryable =
        error.code === "network" ||
        error.code === "timeout" ||
        error.code === "unavailable" ||
        error.code === "rate_limit";
      if (!retryable || attempt === MAX_ATTEMPTS - 1 || signal?.aborted) {
        throw error;
      }

      const delay = error.retryAfterMs ?? 300 * 2 ** attempt;
      await sleep(delay);
    }
  }

  throw new OpenFDAError("unknown", "FDA request failed.");
}

export function requestOpenFDA(endpoint, query = {}, { signal } = {}) {
  const url = buildUrl(endpoint, query);
  const key = url.toString();
  const cached = responseCache.get(key);

  if (cached && cached.expiresAt > Date.now()) {
    responseCache.delete(key);
    responseCache.set(key, cached);
    return Promise.resolve(cached.value);
  }
  if (cached) responseCache.delete(key);

  if (inFlightRequests.has(key)) return inFlightRequests.get(key);

  const request = fetchWithRetry(url, signal)
    .then((result) => {
      cacheResponse(key, result);
      return result;
    })
    .finally(() => inFlightRequests.delete(key));

  inFlightRequests.set(key, request);
  return request;
}

export function clearOpenFDACache() {
  responseCache.clear();
}
