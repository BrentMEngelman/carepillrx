import { getDataset } from "./dataset.js";
import { normalizeFoodAdverseEvent } from "./normalizers.js";

const FOOD_EVENT_SCHEMA = {
  dateField: "date_created",
  defaultSortKey: "eventDate",
  sortFields: { eventDate: "date_created" },
  searchFields: {
    productName: ["products.name_brand"],
    brandName: ["products.name_brand"],
  },
};

const FOOD_ENFORCEMENT_SCHEMA = {
  dateField: "report_date",
  defaultSortKey: "reportDate",
  sortFields: { reportDate: "report_date" },
  searchFields: {
    productName: ["product_description"],
    manufacturer: ["recalling_firm"],
    brandName: ["product_description"],
  },
};

export async function getFoodAdverseEvents(options = {}) {
  const page = await getDataset("food/event", options, FOOD_EVENT_SCHEMA);
  return { ...page, data: page.data.map(normalizeFoodAdverseEvent) };
}

export function getFoodEnforcementReports(options = {}) {
  return getDataset("food/enforcement", options, FOOD_ENFORCEMENT_SCHEMA);
}
