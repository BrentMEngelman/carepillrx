import assert from "node:assert/strict";
import { test } from "node:test";
import {
  filterMedications,
  MedicationValidationError,
  normalizeMedicationInput,
  normalizeMedicationListOptions,
  sortMedications,
} from "../src/services/medications/medicationValidation.js";

const medications = [
  {
    id: "1",
    name: "Vitamin C",
    dosage: "500mg",
    type: "Supplement",
    frequency: "Morning",
    createdAt: "2025-02-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Aspirin",
    dosage: "81mg",
    type: "Prescription",
    frequency: "Evening",
    createdAt: "2025-02-02T00:00:00Z",
  },
];

test("medication input is trimmed and notes may be blank", () => {
  assert.deepEqual(
    normalizeMedicationInput({
      name: "  Aspirin ",
      dosage: " 81mg ",
      type: "Prescription",
      frequency: "Evening",
    }),
    {
      name: "Aspirin",
      dosage: "81mg",
      type: "Prescription",
      frequency: "Evening",
      notes: "",
    },
  );
});

test("medication input rejects unsupported values and oversized fields", () => {
  assert.throws(
    () => normalizeMedicationInput({ name: " ", dosage: "5mg" }),
    MedicationValidationError,
  );
  assert.throws(
    () => normalizeMedicationInput({
      name: "Medication",
      dosage: "5mg",
      type: "Other",
      frequency: "Morning",
    }),
    /valid medication type/,
  );
  assert.throws(
    () => normalizeMedicationInput({
      name: "M".repeat(121),
      dosage: "5mg",
      type: "Prescription",
      frequency: "Morning",
    }),
    /120 characters or fewer/,
  );
});

test("list options enforce bounded pages and supported sorting", () => {
  assert.deepEqual(normalizeMedicationListOptions({ search: "  aspirin " }), {
    limit: 50,
    offset: 0,
    search: "aspirin",
    type: "",
    frequency: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  assert.throws(() => normalizeMedicationListOptions({ limit: 101 }), /between 1 and 100/);
  assert.throws(() => normalizeMedicationListOptions({ sortBy: "ownerUid" }), /sort field/);
  assert.throws(() => normalizeMedicationListOptions({ search: 42 }), /must be a string/);
});

test("medication filtering and sorting do not mutate the source list", () => {
  const filtered = filterMedications(medications, {
    search: "vita",
    type: "Supplement",
  });

  assert.deepEqual(filtered.map((item) => item.name), ["Vitamin C"]);
  assert.deepEqual(
    sortMedications(medications, { sortBy: "name", sortOrder: "asc" })
      .map((item) => item.name),
    ["Aspirin", "Vitamin C"],
  );
  assert.equal(medications[0].name, "Vitamin C");
});
