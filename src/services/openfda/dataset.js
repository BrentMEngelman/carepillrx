import { requestOpenFDA } from "./client.js";
import { buildOpenFDAQuery } from "./query.js";

export function getDataset(endpoint, options, schema) {
  const query = buildOpenFDAQuery(options, schema);
  return requestOpenFDA(endpoint, query);
}
