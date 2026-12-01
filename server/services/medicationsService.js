import {
  MedicationValidationError,
  normalizeMedicationId,
  normalizeMedicationInput,
  normalizeMedicationListOptions,
} from "../../src/services/medications/medicationValidation.js";
import { createMongoMedicationsRepository } from "../repositories/mongoMedicationsRepository.js";

function getQueryString(query, key) {
  const value = query[key];
  if (value === undefined) return "";
  if (typeof value !== "string") {
    throw new MedicationValidationError(`${key} must be a single text value.`);
  }
  return value;
}

function getQueryInteger(query, key, fallback) {
  const value = query[key];
  if (value === undefined) return fallback;
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new MedicationValidationError(`${key} must be a non-negative integer.`);
  }
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed)) {
    throw new MedicationValidationError(`${key} is outside the supported range.`);
  }
  return parsed;
}

export function createMedicationsService(getDatabase) {
  async function getRepository() {
    const database = await getDatabase();
    return createMongoMedicationsRepository(database.collection("medications"));
  }

  return Object.freeze({
    async list(ownerUid, query) {
      const options = normalizeMedicationListOptions({
        limit: getQueryInteger(query, "limit", 50),
        offset: getQueryInteger(query, "offset", 0),
        search: getQueryString(query, "search"),
        type: getQueryString(query, "type"),
        frequency: getQueryString(query, "frequency"),
        sortBy: getQueryString(query, "sortBy") || "createdAt",
        sortOrder: getQueryString(query, "sortOrder") || "desc",
      });
      const repository = await getRepository();
      return repository.list(ownerUid, options);
    },

    async get(ownerUid, rawId) {
      const id = normalizeMedicationId(rawId);
      const repository = await getRepository();
      return repository.get(ownerUid, id);
    },

    async create(ownerUid, rawInput) {
      const input = normalizeMedicationInput(rawInput);
      const repository = await getRepository();
      return repository.create(ownerUid, input);
    },

    async update(ownerUid, rawId, rawInput) {
      const id = normalizeMedicationId(rawId);
      const input = normalizeMedicationInput(rawInput);
      const repository = await getRepository();
      return repository.update(ownerUid, id, input);
    },

    async delete(ownerUid, rawId) {
      const id = normalizeMedicationId(rawId);
      const repository = await getRepository();
      return repository.delete(ownerUid, id);
    },
  });
}
