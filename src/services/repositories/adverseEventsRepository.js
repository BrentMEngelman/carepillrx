import {
  getDeviceAdverseEvents,
  getDrugAdverseEvents,
  getFoodAdverseEvents,
  OpenFDAError,
} from "../openfda/index.js";

const REQUIRED_METHODS = [
  "getDrugAdverseEvents",
  "getFoodAdverseEvents",
  "getDeviceAdverseEvents",
];

function sortByEventDate(events, order = "desc") {
  const direction = order === "asc" ? 1 : -1;
  return [...events].sort(
    (left, right) =>
      direction * left.eventDate.localeCompare(right.eventDate),
  );
}

/**
 * @typedef {object} AdverseEventsDataSource
 * @property {(options?: object) => Promise<object>} getDrugAdverseEvents
 * @property {(options?: object) => Promise<object>} getFoodAdverseEvents
 * @property {(options?: object) => Promise<object>} getDeviceAdverseEvents
 */

/**
 * The repository is the UI's data contract. A database adapter can implement
 * this same contract later without changing hooks or components.
 * @param {AdverseEventsDataSource} dataSource
 */
export function createAdverseEventsRepository(dataSource) {
  for (const method of REQUIRED_METHODS) {
    if (typeof dataSource?.[method] !== "function") {
      throw new TypeError(`Adverse events data source must implement ${method}().`);
    }
  }

  return Object.freeze({
    getDrugAdverseEvents(options = {}) {
      return dataSource.getDrugAdverseEvents(options);
    },
    getFoodAdverseEvents(options = {}) {
      return dataSource.getFoodAdverseEvents(options);
    },
    getDeviceAdverseEvents(options = {}) {
      return dataSource.getDeviceAdverseEvents(options);
    },
    async getAdverseEvents(options = {}) {
      if (options.manufacturer || options.genericName) {
        throw new OpenFDAError(
          "invalid_search",
          "Combined FDA searches support product and brand names. Use a category-specific search for manufacturer or generic name.",
        );
      }

      const pages = await Promise.all([
        dataSource.getDrugAdverseEvents(options),
        dataSource.getFoodAdverseEvents(options),
        dataSource.getDeviceAdverseEvents(options),
      ]);
      const data = sortByEventDate(
        pages.flatMap((page) => page.data),
        options.sortOrder,
      );

      return {
        data,
        total: pages.reduce((total, page) => total + page.total, 0),
        limit: pages.reduce((limit, page) => limit + page.limit, 0),
        skip: Number(options.skip) || 0,
        lastUpdated: pages
          .map((page) => page.lastUpdated)
          .filter(Boolean)
          .sort()
          .at(-1) || null,
      };
    },
  });
}

const openFDADataSource = {
  getDrugAdverseEvents,
  getFoodAdverseEvents,
  getDeviceAdverseEvents,
};

export const adverseEventsRepository =
  createAdverseEventsRepository(openFDADataSource);
