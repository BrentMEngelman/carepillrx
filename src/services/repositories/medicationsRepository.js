import { httpMedicationDataSource } from "../medications/httpMedicationDataSource.js";
import {
  filterMedications,
  normalizeMedicationId,
  normalizeMedicationInput,
  normalizeMedicationListOptions,
  sortMedications,
} from "../medications/medicationValidation.js";

const REQUIRED_METHODS = ["list", "search", "get", "create", "update", "delete"];

/**
 * The repository is the UI data contract; another data source can replace
 * SQL Connect without changing components or hooks.
 * @param {object} dataSource Methods matching the medication data contract.
 */
export function createMedicationsRepository(dataSource) {
  for (const method of REQUIRED_METHODS) {
    if (typeof dataSource?.[method] !== "function") {
      throw new TypeError(`Medication data source must implement ${method}().`);
    }
  }

  return Object.freeze({
    filter: filterMedications,
    sort: sortMedications,

    async list(options = {}) {
      const normalized = normalizeMedicationListOptions(options);
      const page = normalized.search
        ? await dataSource.search(normalized)
        : await dataSource.list(normalized);

      return {
        data: sortMedications(
          filterMedications(page, normalized),
          normalized,
        ),
        limit: normalized.limit,
        offset: normalized.offset,
        hasMore: page.length === normalized.limit,
      };
    },

    get(id) {
      return dataSource.get(normalizeMedicationId(id));
    },

    create(input) {
      return dataSource.create(normalizeMedicationInput(input));
    },

    update(id, input) {
      return dataSource.update(
        normalizeMedicationId(id),
        normalizeMedicationInput(input),
      );
    },

    delete(id) {
      return dataSource.delete(normalizeMedicationId(id));
    },
  });
}

export const medicationsRepository = createMedicationsRepository(
  httpMedicationDataSource,
);
