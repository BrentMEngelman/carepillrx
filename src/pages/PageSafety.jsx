import { useId, useState } from "react";
import {
  AlertTriangle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  ShieldAlert,
} from "lucide-react";
import {
  useDeviceAdverseEvents,
  useDrugAdverseEvents,
  useFoodAdverseEvents,
} from "../hooks/useAdverseEvents";

const PAGE_SIZE = 10;

const SEARCH_FIELDS = [
  { value: "productName", label: "Product name" },
  { value: "manufacturer", label: "Manufacturer" },
  { value: "brandName", label: "Brand name" },
  { value: "genericName", label: "Generic name" },
];

const SEVERITY_FILTERS = [
  { value: "all", label: "All severity levels" },
  { value: "death", label: "Death reported" },
  { value: "serious", label: "Serious (excluding death)" },
  { value: "notSerious", label: "Non-serious" },
  { value: "unknown", label: "Unclassified" },
];

const CATEGORIES = [
  { value: "drug", label: "Drug adverse events" },
  { value: "food", label: "Food adverse events" },
  { value: "device", label: "Device adverse events" },
];

const FDA_ADVERSE_EVENT_GUIDANCE = {
  drug: "https://open.fda.gov/apis/drug/event/",
  food: "https://open.fda.gov/apis/food/event/",
  device: "https://open.fda.gov/apis/device/event/",
};

const SEVERITY_STYLES = {
  death: {
    card: "border-red-300 bg-red-50",
    badge: "bg-red-100 text-red-900",
    label: "Death reported",
  },
  serious: {
    card: "border-amber-300 bg-amber-50",
    badge: "bg-amber-100 text-amber-900",
    label: "Serious event reported",
  },
  notSerious: {
    card: "border-slate-200 bg-white",
    badge: "bg-slate-100 text-slate-700",
    label: "Not marked serious",
  },
  unknown: {
    card: "border-slate-200 bg-white",
    badge: "bg-slate-100 text-slate-700",
    label: "Seriousness not reported",
  },
};

function HighlightedText({ value, searchTerm }) {
  const text = String(value ?? "");
  if (!searchTerm) return text;

  const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escapedTerm})`, "gi"));

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark
        key={index}
        className="rounded bg-yellow-200 px-0.5 text-slate-950"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function AdverseEventCard({ event, searchTerm }) {
  const [manufacturerVisible, setManufacturerVisible] = useState(false);
  const manufacturerId = useId();
  const severity = SEVERITY_STYLES[event.severity];

  return (
    <article
      className={`rounded-2xl border p-5 shadow-sm ${severity?.card || "border-slate-200 bg-white"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-900">
              {event.type}
            </span>
            <span className="text-xs text-slate-500">
              {event.eventDate || "Date not reported"}
            </span>
          </div>
          <h4 className="mt-2 text-base font-semibold text-slate-900">
            <HighlightedText value={event.productName} searchTerm={searchTerm} />
          </h4>
          <p className="mt-1 break-all text-xs text-slate-500">
            {event.safetyReportId
              ? "FDA Safety Report ID"
              : "Source report ID"}
            : {event.safetyReportId || event.id || "Not reported"}
          </p>
          <button
            type="button"
            aria-expanded={manufacturerVisible}
            aria-controls={manufacturerId}
            onClick={() => setManufacturerVisible((visible) => !visible)}
            className="mt-1 inline-flex min-h-5 items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ChevronRight
              aria-hidden="true"
              className={`h-3 w-3 transition-transform ${manufacturerVisible ? "rotate-90" : ""}`}
            />
            Manufacturer details
          </button>
          <p
            id={manufacturerId}
            hidden={!manufacturerVisible}
            className="mt-1 text-xs text-slate-500"
          >
            Manufacturer:{" "}
            <HighlightedText
              value={event.manufacturer}
              searchTerm={searchTerm}
            />
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {severity && (
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${severity.badge}`}
            >
              {severity.label}
            </span>
          )}
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            FDA report
          </span>
        </div>
      </div>
      <dl className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Reported reaction
          </dt>
          <dd className="mt-1 text-sm leading-5 text-slate-700">
            <HighlightedText value={event.reaction} searchTerm={searchTerm} />
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Reported outcome
          </dt>
          <dd className="mt-1 text-sm leading-5 text-slate-700">
            <HighlightedText value={event.outcome} searchTerm={searchTerm} />
          </dd>
        </div>
      </dl>
    </article>
  );
}

function AdverseEventCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="h-5 w-16 rounded-full bg-slate-200" />
            <div className="h-3 w-24 rounded bg-slate-200" />
          </div>
          <div className="mt-3 h-5 w-2/3 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-36 rounded bg-slate-200" />
        </div>
        <div className="h-6 w-20 rounded-full bg-slate-200" />
      </div>
      <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div>
          <div className="h-3 w-28 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-full rounded bg-slate-200" />
          <div className="mt-1 h-4 w-3/4 rounded bg-slate-200" />
        </div>
        <div>
          <div className="h-3 w-28 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-full rounded bg-slate-200" />
          <div className="mt-1 h-4 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    </article>
  );
}

function AdverseEventsPagination({
  result,
  hasNextPage,
  pageIndex,
  setPageIndex,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <p className="text-slate-500">
        {result.total.toLocaleString()} matching reports
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPageIndex((page) => Math.max(0, page - 1))}
          disabled={pageIndex === 0 || result.loading}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>
        <span className="text-xs text-slate-500">Page {pageIndex + 1}</span>
        <button
          type="button"
          onClick={() => setPageIndex((page) => page + 1)}
          disabled={!hasNextPage || result.loading}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function AdverseEventsPanel() {
  const [category, setCategory] = useState("drug");
  const [searchField, setSearchField] = useState("productName");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [pageIndex, setPageIndex] = useState(0);
  const [submittedFilters, setSubmittedFilters] = useState(null);

  const submittedCategory = submittedFilters?.category;
  const activeCategory = submittedCategory || category;
  const submittedSearch = submittedFilters?.search || "";
  const searchOptions = submittedSearch
    ? { [submittedFilters.searchField]: submittedSearch }
    : {};
  const requestOptions = {
    ...searchOptions,
    dateFrom: submittedFilters?.dateFrom || undefined,
    dateTo: submittedFilters?.dateTo || undefined,
    severity:
      submittedFilters?.category === "drug" &&
      submittedFilters.severityFilter !== "all"
        ? submittedFilters.severityFilter
        : undefined,
    sortBy: "eventDate",
    sortOrder: submittedFilters?.sortOrder || "desc",
    limit: PAGE_SIZE,
    skip: pageIndex * PAGE_SIZE,
  };

  const drugEvents = useDrugAdverseEvents({
    ...requestOptions,
    enabled: submittedCategory === "drug",
  });
  const foodEvents = useFoodAdverseEvents({
    ...requestOptions,
    enabled: submittedCategory === "food",
  });
  const deviceEvents = useDeviceAdverseEvents({
    ...requestOptions,
    enabled: submittedCategory === "device",
  });

  const activeResult = {
    drug: drugEvents,
    food: foodEvents,
    device: deviceEvents,
  }[activeCategory];
  const hasNextPage =
    activeResult.skip + activeResult.limit < activeResult.total;
  const currentFilters = {
    category,
    searchField,
    search: search.trim(),
    dateFrom,
    dateTo,
    sortOrder,
    severityFilter,
  };
  const hasUnappliedChanges =
    submittedFilters &&
    JSON.stringify(currentFilters) !== JSON.stringify(submittedFilters);
  const visibleSearchFields = SEARCH_FIELDS.map((field) => ({
    ...field,
    disabled:
      category === "food" &&
      ["manufacturer", "genericName"].includes(field.value),
  }));

  function changeCategory(value) {
    setCategory(value);
    setSearchField("productName");
    if (value !== "drug") setSeverityFilter("all");
  }

  function handleSearch(event) {
    event.preventDefault();
    const nextFilters = {
      ...currentFilters,
    };
    const filtersUnchanged =
      submittedFilters &&
      JSON.stringify(nextFilters) === JSON.stringify(submittedFilters);

    setPageIndex(0);
    setSubmittedFilters(nextFilters);
    if (filtersUnchanged && pageIndex === 0) {
      activeResult.refetch();
    }
  }

  return (
    <section className="space-y-5 border-t border-slate-200 pt-7">
      <div>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-emerald-800" />
          <h3 className="text-xl font-bold text-slate-900">
            FDA adverse event reports
          </h3>
        </div>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Search public drug, food, and device reports from openFDA.
        </p>
      </div>

      <aside
        role="note"
        className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950"
      >
        <p className="font-semibold">
          A report cannot prove that a product caused a reaction.
        </p>
        <p className="mt-1">
          These reports are not verified proof that a product caused a reaction
          and should not be used to make treatment decisions.{" "}
          <a
            href={FDA_ADVERSE_EVENT_GUIDANCE[activeCategory]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            Read FDA guidance
          </a>
          .
        </p>
        <p className="mt-1">
          Not every event ID is an FDA Safety Report ID. Only IDs labeled “FDA
          Safety Report ID” come from the FDA safety report field; other cards
          show a source-specific report ID, such as a company number or device
          report key.
        </p>
        <p className="mt-1">
          For drug reports, death-flagged cases are red; other serious cases
          are amber; cases marked non-serious or with no serious classification
          remain neutral. A death case may also be included in FDA aggregate
          serious-case counts. These colors reflect submitted report flags, not
          FDA verification of severity or causation.
        </p>
      </aside>

      <form
        onSubmit={handleSearch}
        className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="text-xs font-semibold text-slate-600">
          Report type
          <select
            value={category}
            onChange={(event) => changeCategory(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            {CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        {category === "drug" && (
          <label className="text-xs font-semibold text-slate-600">
            Severity
            <select
              value={severityFilter}
              onChange={(event) => setSeverityFilter(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
            >
              {SEVERITY_FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="text-xs font-semibold text-slate-600">
          Search by
          <select
            value={searchField}
            onChange={(event) => {
              setSearchField(event.target.value);
            }}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            {visibleSearchFields.map((field) => (
              <option
                key={field.value}
                value={field.value}
                disabled={field.disabled}
              >
                {field.label}
                {field.disabled ? " (not in FDA dataset)" : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-600 sm:col-span-2">
          Search term
          <span className="relative mt-1.5 block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              maxLength={120}
              placeholder="Leave blank to search all reports"
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400"
            />
          </span>
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Reported from
          <input
            type="date"
            value={dateFrom}
            onChange={(event) => setDateFrom(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          />
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Reported through
          <input
            type="date"
            value={dateTo}
            onChange={(event) => setDateTo(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          />
        </label>

        <label className="text-xs font-semibold text-slate-600">
          Sort by report date
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
        <div className="flex justify-end sm:col-span-2 lg:col-span-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            <Search className="h-4 w-4" />
            Search reports
          </button>
        </div>
      </form>

      {submittedFilters && (
        <AdverseEventsPagination
          result={activeResult}
          hasNextPage={hasNextPage}
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
        />
      )}

      {hasUnappliedChanges && (
        <p role="status" className="text-sm text-slate-600">
          Search criteria have changed. Select Search reports to update the
          results shown.
        </p>
      )}

      <div
        aria-live="polite"
        aria-busy={activeResult.loading}
        className="space-y-3"
      >
        {!submittedFilters && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-sm font-semibold text-slate-800">
              No reports loaded
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Choose a report type and select Search reports. Leave the search
              term blank to load all reports matching the selected filters.
            </p>
          </div>
        )}

        {activeResult.loading && (
          <>
            <p role="status" className="sr-only">
              Loading FDA reports
            </p>
            {Array.from({ length: PAGE_SIZE }, (_, index) => (
              <AdverseEventCardSkeleton key={index} />
            ))}
          </>
        )}

        {activeResult.error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
          >
            <span>{activeResult.error}</span>
            <button
              type="button"
              onClick={activeResult.refetch}
              className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-semibold hover:bg-red-100"
            >
              <RefreshCw className="h-4 w-4" /> Try again
            </button>
          </div>
        )}

        {activeResult.empty && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
            <CheckCircle className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-sm font-semibold text-slate-800">
              No reports found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try a different product name or date range.
            </p>
          </div>
        )}

        {!activeResult.loading &&
          !activeResult.error &&
          activeResult.data.map((event, index) => (
            <AdverseEventCard
              key={`${event.type}:${event.id || "report"}:${index}`}
              event={event}
              searchTerm={submittedSearch}
            />
          ))}
      </div>

      {submittedFilters && (
        <AdverseEventsPagination
          result={activeResult}
          hasNextPage={hasNextPage}
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
        />
      )}

      {activeCategory === "food" && (
        <p className="text-xs leading-5 text-slate-500">
          Food adverse-event reports do not include structured manufacturer or
          generic-name fields in the openFDA dataset.
        </p>
      )}
    </section>
  );
}

export default function PageSafety({ warnings, highContrast }) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold">
          Supplement & Drug Interaction Safety Hub
        </h2>
        <p className="text-sm opacity-75">
          Automated screening for vitamins and prescriptions scheduled together.
        </p>
      </section>

      {warnings.length === 0 ? (
        <div
          className={`space-y-3 rounded-2xl border p-8 text-center ${highContrast ? "bg-zinc-900 border-green-500" : "bg-emerald-50 border-emerald-200"}`}
        >
          <CheckCircle className="mx-auto h-12 w-12 text-emerald-600" />
          <h3 className="text-xl font-bold text-emerald-900">
            No Conflict Warnings Found
          </h3>
          <p className="mx-auto max-w-md text-sm text-emerald-700">
            Your current pill schedule has no known high-risk supplement/drug
            conflicts in our rule database.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {warnings.map((warn) => (
            <div
              key={warn.id}
              className={`space-y-3 rounded-2xl border p-6 ${
                highContrast
                  ? "bg-zinc-900 border-red-500"
                  : "bg-red-50 border-red-200 text-red-950"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-7 w-7 flex-shrink-0 text-red-600" />
                  <div>
                    <span className="rounded bg-red-200 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-red-900">
                      {warn.severity} Risk Warning
                    </span>
                    <h3 className="mt-1 text-xl font-bold">{warn.title}</h3>
                  </div>
                </div>
                <div className="rounded-lg border border-red-200 bg-white/80 px-3 py-1 text-sm font-bold">
                  {warn.detected[0]} + {warn.detected[1]}
                </div>
              </div>

              <p className="text-sm leading-relaxed">{warn.description}</p>

              <div className="rounded-xl border border-red-200/60 bg-white/60 p-3 text-xs font-semibold">
                <strong>Recommended Action:</strong> {warn.action}
              </div>
            </div>
          ))}
        </div>
      )}

      <AdverseEventsPanel />
    </div>
  );
}
