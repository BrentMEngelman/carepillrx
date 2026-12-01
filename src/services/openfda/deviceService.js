import { getDataset } from "./dataset.js";
import { normalizeDeviceAdverseEvent } from "./normalizers.js";

const DEVICE_EVENT_SCHEMA = {
  dateField: "date_received",
  defaultSortKey: "eventDate",
  sortFields: { eventDate: "date_received" },
  searchFields: {
    productName: ["device.brand_name", "device.generic_name"],
    manufacturer: ["device.manufacturer_d_name", "manufacturer_name"],
    brandName: ["device.brand_name"],
    genericName: ["device.generic_name"],
  },
};

const DEVICE_RECALL_SCHEMA = {
  dateField: "event_date_posted",
  defaultSortKey: "datePosted",
  sortFields: { datePosted: "event_date_posted" },
  searchFields: {
    productName: ["product_description"],
    manufacturer: ["recalling_firm"],
    brandName: ["product_description"],
    genericName: ["product_description"],
  },
};

const DEVICE_510K_SCHEMA = {
  dateField: "decision_date",
  defaultSortKey: "decisionDate",
  sortFields: { decisionDate: "decision_date" },
  searchFields: {
    productName: ["device_name"],
    manufacturer: ["applicant"],
    brandName: ["device_name"],
    genericName: ["device_name"],
  },
};

const DEVICE_CLASSIFICATION_SCHEMA = {
  searchFields: {
    productName: ["device_name"],
    brandName: ["device_name"],
    genericName: ["device_name"],
  },
};

const DEVICE_REGISTRATION_SCHEMA = {
  searchFields: {
    productName: ["proprietary_name", "products.openfda.device_name"],
    manufacturer: [
      "registration.name",
      "registration.owner_operator.firm_name",
    ],
    brandName: ["proprietary_name"],
    genericName: ["products.openfda.device_name"],
  },
};

export async function getDeviceAdverseEvents(options = {}) {
  const page = await getDataset("device/event", options, DEVICE_EVENT_SCHEMA);
  return { ...page, data: page.data.map(normalizeDeviceAdverseEvent) };
}

export function getDeviceRecalls(options = {}) {
  return getDataset("device/recall", options, DEVICE_RECALL_SCHEMA);
}

export function getDevice510kClearances(options = {}) {
  return getDataset("device/510k", options, DEVICE_510K_SCHEMA);
}

export function getDeviceClassifications(options = {}) {
  return getDataset(
    "device/classification",
    options,
    DEVICE_CLASSIFICATION_SCHEMA,
  );
}

export function getDeviceRegistrationListings(options = {}) {
  return getDataset(
    "device/registrationlisting",
    options,
    DEVICE_REGISTRATION_SCHEMA,
  );
}
