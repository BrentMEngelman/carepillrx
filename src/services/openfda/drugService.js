import { getDataset } from "./dataset.js";
import {
  DRUG_SERIOUSNESS_FLAGS,
  normalizeDrugAdverseEvent,
} from "./normalizers.js";

const nonDeathSeriousFlags = ["serious", ...DRUG_SERIOUSNESS_FLAGS];
const allSeriousnessFlags = ["seriousnessdeath", ...DRUG_SERIOUSNESS_FLAGS];

const DRUG_EVENT_SCHEMA = {
  dateField: "receivedate",
  defaultSortKey: "eventDate",
  sortFields: { eventDate: "receivedate" },
  severityFilters: {
    death: "seriousnessdeath:1",
    serious: `(${nonDeathSeriousFlags.map((flag) => `${flag}:1`).join(" OR ")}) AND NOT seriousnessdeath:1`,
    notSerious: `serious:2 AND ${allSeriousnessFlags.map((flag) => `NOT ${flag}:1`).join(" AND ")}`,
    unknown: `NOT serious:1 AND NOT serious:2 AND ${allSeriousnessFlags.map((flag) => `NOT ${flag}:1`).join(" AND ")}`,
  },
  searchFields: {
    productName: ["patient.drug.medicinalproduct"],
    manufacturer: ["patient.drug.openfda.manufacturer_name"],
    brandName: ["patient.drug.openfda.brand_name"],
    genericName: ["patient.drug.openfda.generic_name"],
  },
};

const DRUG_LABEL_SCHEMA = {
  dateField: "effective_time",
  defaultSortKey: "effectiveTime",
  sortFields: { effectiveTime: "effective_time" },
  searchFields: {
    productName: ["openfda.brand_name", "openfda.generic_name"],
    manufacturer: ["openfda.manufacturer_name"],
    brandName: ["openfda.brand_name"],
    genericName: ["openfda.generic_name"],
  },
};

const DRUG_ENFORCEMENT_SCHEMA = {
  dateField: "report_date",
  defaultSortKey: "reportDate",
  sortFields: { reportDate: "report_date" },
  searchFields: {
    productName: ["product_description"],
    manufacturer: ["recalling_firm"],
    brandName: ["product_description"],
    genericName: ["product_description"],
  },
};

const DRUG_NDC_SCHEMA = {
  dateField: "marketing_start_date",
  defaultSortKey: "marketingStartDate",
  sortFields: { marketingStartDate: "marketing_start_date" },
  searchFields: {
    productName: ["brand_name", "generic_name"],
    manufacturer: ["labeler_name"],
    brandName: ["brand_name"],
    genericName: ["generic_name"],
  },
};

export async function getDrugAdverseEvents(options = {}) {
  const page = await getDataset("drug/event", options, DRUG_EVENT_SCHEMA);
  return { ...page, data: page.data.map(normalizeDrugAdverseEvent) };
}

export function getDrugLabels(options = {}) {
  return getDataset("drug/label", options, DRUG_LABEL_SCHEMA);
}

export function getDrugEnforcementReports(options = {}) {
  return getDataset("drug/enforcement", options, DRUG_ENFORCEMENT_SCHEMA);
}

export function getDrugNdcDirectory(options = {}) {
  return getDataset("drug/ndc", options, DRUG_NDC_SCHEMA);
}
