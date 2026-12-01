import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  clearOpenFDACache,
  OpenFDAError,
  requestOpenFDA,
} from "../src/services/openfda/client.js";
import { getDrugAdverseEvents } from "../src/services/openfda/drugService.js";
import { getFoodAdverseEvents } from "../src/services/openfda/foodService.js";
import {
  normalizeDeviceAdverseEvent,
  normalizeDrugAdverseEvent,
  normalizeFoodAdverseEvent,
} from "../src/services/openfda/normalizers.js";

const originalFetch = globalThis.fetch;

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), { status, headers });
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  clearOpenFDACache();
});

test("drug adverse events build FDA filters and normalize a report", async () => {
  let requestUrl;
  globalThis.fetch = async (url) => {
    requestUrl = new URL(url);
    return jsonResponse({
      meta: { results: { total: 1, limit: 1, skip: 0 } },
      results: [
        {
          safetyreportid: "report-1",
          receivedate: "20250203",
          serious: "1",
          seriousnesshospitalization: "1",
          patient: {
            drug: [
              {
                drugcharacterization: "1",
                medicinalproduct: "Sample medicine",
                openfda: { manufacturer_name: ["Example Labs"] },
              },
            ],
            reaction: [{ reactionmeddrapt: "NAUSEA" }],
          },
        },
      ],
    });
  };

  const result = await getDrugAdverseEvents({
    productName: "Sample medicine",
    manufacturer: "Example Labs",
    dateFrom: "2025-02-01",
    dateTo: "2025-02-28",
    sortOrder: "asc",
    severity: "serious",
    limit: 1,
  });

  assert.equal(requestUrl.pathname, "/drug/event.json");
  const query = requestUrl.searchParams.get("search");
  assert.match(query, /patient\.drug\.medicinalproduct/);
  assert.match(query, /receivedate:\[20250201 TO 20250228\]/);
  assert.match(query, /seriousnesshospitalization:1/);
  assert.match(query, /NOT seriousnessdeath:1/);
  assert.equal(requestUrl.searchParams.get("sort"), "receivedate:asc");
  assert.deepEqual(result.data[0], {
    id: "report-1",
    safetyReportId: "report-1",
    type: "drug",
    severity: "serious",
    eventDate: "2025-02-03",
    productName: "Sample medicine",
    manufacturer: "Example Labs",
    reaction: "NAUSEA",
    outcome: "Hospitalization reported",
    source: "openFDA",
  });
});

test("food event normalization reflects source fields and missing manufacturer", () => {
  const event = normalizeFoodAdverseEvent({
    report_number: "food-1",
    date_created: "20250102",
    products: [{ role: "Suspect", name_brand: "Sample snack" }],
    reactions: ["RASH"],
    outcomes: ["HOSPITALIZATION"],
  });

  assert.deepEqual(event, {
    id: "food-1",
    type: "food",
    eventDate: "2025-01-02",
    productName: "Sample snack",
    manufacturer: "Not reported by openFDA",
    reaction: "RASH",
    outcome: "HOSPITALIZATION",
    source: "openFDA",
  });
});

test("food adverse-event search rejects unsupported manufacturer filters", async () => {
  await assert.rejects(
    getFoodAdverseEvents({ manufacturer: "Example Foods" }),
    (error) =>
      error instanceof OpenFDAError &&
      error.code === "invalid_search" &&
      /does not support searching by manufacturer/.test(error.message),
  );
});

test("drug severity filters apply FDA flags before pagination", async () => {
  const queries = [];
  globalThis.fetch = async (url) => {
    queries.push(new URL(url).searchParams.get("search"));
    return jsonResponse({
      meta: { results: { total: 0, limit: 1, skip: 0 } },
      results: [],
    });
  };

  for (const severity of ["death", "serious", "notSerious", "unknown"]) {
    await getDrugAdverseEvents({ severity, limit: 1 });
  }

  assert.match(queries[0], /seriousnessdeath:1/);
  assert.match(queries[1], /serious:1 OR/);
  assert.match(queries[1], /NOT seriousnessdeath:1/);
  assert.match(queries[2], /serious:2/);
  assert.match(queries[3], /NOT serious:1 AND NOT serious:2/);
});

test("severity filters are rejected for datasets without severity fields", async () => {
  await assert.rejects(
    getFoodAdverseEvents({ severity: "death" }),
    (error) =>
      error instanceof OpenFDAError &&
      error.code === "invalid_search" &&
      /does not support severity filtering/.test(error.message),
  );
});

test("device adverse event normalizes device and patient report fields", () => {
  const event = normalizeDeviceAdverseEvent({
    mdr_report_key: "device-1",
    date_received: "20250304",
    event_type: "Injury",
    device: [
      {
        brand_name: "Sample device",
        generic_name: "Test device",
        manufacturer_d_name: "Example Medical",
      },
    ],
    patient: [{ sequence_number_outcome: ["Required Intervention"] }],
  });

  assert.deepEqual(event, {
    id: "device-1",
    type: "device",
    eventDate: "2025-03-04",
    productName: "Sample device; Test device",
    manufacturer: "Example Medical",
    reaction: "Injury",
    outcome: "Required Intervention",
    source: "openFDA",
  });
});

test("duplicate identical requests share one in-flight request", async () => {
  let callCount = 0;
  globalThis.fetch = async () => {
    callCount += 1;
    await new Promise((resolve) => setTimeout(resolve, 10));
    return jsonResponse({
      meta: { results: { total: 0, limit: 1, skip: 0 } },
      results: [],
    });
  };

  const [first, second] = await Promise.all([
    requestOpenFDA("food/event", { limit: 1, skip: 0 }),
    requestOpenFDA("food/event", { limit: 1, skip: 0 }),
  ]);

  assert.equal(callCount, 1);
  assert.deepEqual(first, second);
});

test("rate-limited requests retry and succeed", async () => {
  let callCount = 0;
  globalThis.fetch = async () => {
    callCount += 1;
    if (callCount === 1) {
      return jsonResponse(
        { error: { code: "TOO_MANY_REQUESTS" } },
        429,
        { "Retry-After": "0.001" },
      );
    }
    return jsonResponse({
      meta: { results: { total: 0, limit: 1, skip: 0 } },
      results: [],
    });
  };

  const result = await requestOpenFDA("food/event", {
    limit: 1,
    skip: 1,
  });

  assert.equal(callCount, 2);
  assert.equal(result.total, 0);
});

test("openFDA 404 responses normalize to an empty page", async () => {
  globalThis.fetch = async () => jsonResponse({ error: { code: "NOT_FOUND" } }, 404);

  const result = await requestOpenFDA("device/event", { limit: 10, skip: 0 });

  assert.deepEqual(result, {
    data: [],
    total: 0,
    limit: 10,
    skip: 0,
    lastUpdated: null,
  });
});

test("drug normalizer preserves the common event shape for incomplete reports", () => {
  assert.deepEqual(normalizeDrugAdverseEvent({ safetyreportid: "incomplete" }), {
    id: "incomplete",
    safetyReportId: "incomplete",
    type: "drug",
    severity: "unknown",
    eventDate: "",
    productName: "",
    manufacturer: "Not reported",
    reaction: "Not reported",
    outcome: "Not reported",
    source: "openFDA",
  });
});

test("drug normalizer distinguishes a company number from a safety report ID", () => {
  const event = normalizeDrugAdverseEvent({ companynumb: "company-1" });

  assert.equal(event.id, "company-1");
  assert.equal(event.safetyReportId, "");
});

test("drug death reports receive death severity ahead of general serious flags", () => {
  const event = normalizeDrugAdverseEvent({
    serious: "1",
    seriousnessdeath: "1",
    seriousnesshospitalization: "1",
  });

  assert.equal(event.severity, "death");
});

test("drug reports marked non-serious retain a neutral severity classification", () => {
  const event = normalizeDrugAdverseEvent({ serious: "2" });

  assert.equal(event.severity, "notSerious");
});
