import { OpenFDAError } from "./client.js";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;
const MAX_SKIP = 25_000;
const SEARCH_FILTERS = [
  "productName",
  "manufacturer",
  "brandName",
  "genericName",
];

function normalizeDate(value, label) {
  if (!value) return null;
  const date = String(value).replaceAll("-", "");
  if (!/^\d{8}$/.test(date)) {
    throw new OpenFDAError(
      "invalid_search",
      `${label} must be a valid calendar date.`,
    );
  }
  const parsedDate = new Date(
    `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}T00:00:00Z`,
  );
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10).replaceAll("-", "") !== date) {
    throw new OpenFDAError(
      "invalid_search",
      `${label} must be a valid calendar date.`,
    );
  }
  return date;
}

function escapeSearchTerm(value) {
  const text = String(value).trim();
  if (
    !text ||
    text.length > 120 ||
    [...text].some((character) => character.charCodeAt(0) < 32)
  ) {
    throw new OpenFDAError(
      "invalid_search",
      "Search terms must contain 1 to 120 printable characters.",
    );
  }
  return text.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}

function validatePagination(options) {
  const limit = Number(options.limit ?? DEFAULT_LIMIT);
  const skip = Number(options.skip ?? 0);

  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    throw new OpenFDAError(
      "invalid_search",
      `Limit must be an integer from 1 to ${MAX_LIMIT}.`,
    );
  }
  if (!Number.isInteger(skip) || skip < 0 || skip > MAX_SKIP) {
    throw new OpenFDAError(
      "invalid_search",
      `Offset must be an integer from 0 to ${MAX_SKIP}.`,
    );
  }

  return { limit, skip };
}

export function buildOpenFDAQuery(options = {}, schema = {}) {
  const clauses = [];

  for (const filterName of SEARCH_FILTERS) {
    const value = options[filterName];
    if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== "" &&
      !schema.searchFields?.[filterName]
    ) {
      throw new OpenFDAError(
        "invalid_search",
        `This FDA dataset does not support searching by ${filterName}.`,
      );
    }
  }

  for (const [filterName, fields] of Object.entries(schema.searchFields || {})) {
    const value = options[filterName];
    if (value === undefined || value === null || String(value).trim() === "") {
      continue;
    }
    if (!fields || fields.length === 0) {
      throw new OpenFDAError(
        "invalid_search",
        `This FDA dataset does not support searching by ${filterName}.`,
      );
    }

    const term = escapeSearchTerm(value);
    const fieldClause = fields
      .map((field) => `${field}:"${term}"`)
      .join(" OR ");
    clauses.push(fields.length > 1 ? `(${fieldClause})` : fieldClause);
  }

  if (options.severity !== undefined && String(options.severity).trim() !== "") {
    const severityFilter = schema.severityFilters?.[options.severity];
    if (typeof severityFilter !== "string") {
      throw new OpenFDAError(
        "invalid_search",
        "This FDA dataset does not support severity filtering.",
      );
    }
    clauses.push(`(${severityFilter})`);
  }

  const dateFrom = normalizeDate(options.dateFrom, "Start date");
  const dateTo = normalizeDate(options.dateTo, "End date");
  if ((dateFrom || dateTo) && !schema.dateField) {
    throw new OpenFDAError(
      "invalid_search",
      "Date filtering is not available for this FDA dataset.",
    );
  }
  if (dateFrom && dateTo && dateFrom > dateTo) {
    throw new OpenFDAError(
      "invalid_search",
      "The start date must be on or before the end date.",
    );
  }
  if (dateFrom || dateTo) {
    clauses.push(
      `${schema.dateField}:[${dateFrom || "*"} TO ${dateTo || "*"}]`,
    );
  }

  const { limit, skip } = validatePagination(options);
  const sortOrder = options.sortOrder || "desc";
  if (!["asc", "desc"].includes(sortOrder)) {
    throw new OpenFDAError(
      "invalid_search",
      "Sort order must be ascending or descending.",
    );
  }

  const sortKey = options.sortBy || schema.defaultSortKey;
  const sortField = schema.sortFields?.[sortKey];
  if (sortKey && !sortField) {
    throw new OpenFDAError(
      "invalid_search",
      "Sorting is not supported for that field in this FDA dataset.",
    );
  }

  return {
    ...(clauses.length > 0 ? { search: clauses.join(" AND ") } : {}),
    limit,
    skip,
    ...(sortField ? { sort: `${sortField}:${sortOrder}` } : {}),
  };
}
