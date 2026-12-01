function values(value) {
  if (Array.isArray(value)) return value.flatMap(values);
  if (value === undefined || value === null) return [];
  const text = String(value).trim();
  return text ? [text] : [];
}

function uniqueJoined(...items) {
  return [...new Set(items.flatMap(values))].join("; ");
}

function normalizeDate(value) {
  const date = values(value)[0] || "";
  if (/^\d{8}$/.test(date)) {
    return `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`;
  }
  return date;
}

function reportedOutcome(flags) {
  const labels = [
    ["seriousnessdeath", "Death reported"],
    ["seriousnesslifethreatening", "Life-threatening event reported"],
    ["seriousnesshospitalization", "Hospitalization reported"],
    ["seriousnessdisabling", "Disability reported"],
    ["seriousnesscongenitalanomali", "Congenital anomaly reported"],
    ["seriousnessother", "Other serious event reported"],
  ];
  const outcomes = labels
    .filter(([key]) => flags?.[key] === "1")
    .map(([, label]) => label);

  if (outcomes.length > 0) return outcomes.join("; ");
  if (flags?.serious === "1") return "Serious event reported";
  return "Not reported";
}

export const DRUG_SERIOUSNESS_FLAGS = Object.freeze([
  "seriousnesslifethreatening",
  "seriousnesshospitalization",
  "seriousnessdisabling",
  "seriousnesscongenitalanomali",
  "seriousnessother",
]);

function reportedSeverity(record) {
  if (record?.seriousnessdeath === "1") return "death";

  if (
    record?.serious === "1" ||
    DRUG_SERIOUSNESS_FLAGS.some((flag) => record?.[flag] === "1")
  ) {
    return "serious";
  }
  if (record?.serious === "2") return "notSerious";
  return "unknown";
}

export function normalizeDrugAdverseEvent(record) {
  const drugs = record.patient?.drug || [];
  const suspectDrugs = drugs.filter((drug) => drug.drugcharacterization === "1");
  const selectedDrugs = suspectDrugs.length > 0 ? suspectDrugs : drugs;
  const reactions = record.patient?.reaction || [];
  const openFDAProducts = selectedDrugs.map((drug) => drug.openfda || {});
  const safetyReportId = values(record.safetyreportid)[0] || "";

  return {
    id: safetyReportId || values(record.companynumb)[0] || "",
    safetyReportId,
    type: "drug",
    severity: reportedSeverity(record),
    eventDate: normalizeDate(record.receivedate || record.receiptdate),
    productName: uniqueJoined(selectedDrugs.map((drug) => drug.medicinalproduct)),
    manufacturer: uniqueJoined(openFDAProducts.map((item) => item.manufacturer_name)) || "Not reported",
    reaction: uniqueJoined(reactions.map((item) => item.reactionmeddrapt)) || "Not reported",
    outcome: reportedOutcome(record),
    source: "openFDA",
  };
}

export function normalizeFoodAdverseEvent(record) {
  const products = record.products || [];
  const suspects = products.filter(
    (product) => product.role?.toLowerCase() === "suspect",
  );
  const selectedProducts = suspects.length > 0 ? suspects : products;

  return {
    id: values(record.report_number)[0] || "",
    type: "food",
    eventDate: normalizeDate(record.date_created || record.date_started),
    productName: uniqueJoined(selectedProducts.map((product) => product.name_brand)) || "Not reported",
    manufacturer: "Not reported by openFDA",
    reaction: uniqueJoined(record.reactions) || "Not reported",
    outcome: uniqueJoined(record.outcomes) || "Not reported",
    source: "openFDA",
  };
}

export function normalizeDeviceAdverseEvent(record) {
  const devices = record.device || [];
  const patients = record.patient || [];
  const productNames = devices.map((device) =>
    uniqueJoined(device.brand_name, device.generic_name),
  );
  const manufacturers = devices.map((device) => device.manufacturer_d_name);
  const outcomes = patients.flatMap((patient) =>
    values(patient.sequence_number_outcome),
  );

  return {
    id: values(record.mdr_report_key)[0] || values(record.report_number)[0] || "",
    type: "device",
    eventDate: normalizeDate(record.date_received || record.date_of_event),
    productName: uniqueJoined(productNames) || "Not reported",
    manufacturer: uniqueJoined(manufacturers) || values(record.manufacturer_name)[0] || "Not reported",
    reaction: uniqueJoined(record.event_type) || "Not reported",
    outcome: uniqueJoined(outcomes) || "Not reported",
    source: "openFDA",
  };
}
