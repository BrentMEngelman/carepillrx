const MEDICATION_TYPES = ["Prescription", "Supplement"];
const MEDICATION_FREQUENCIES = ["Morning", "Noon", "Evening", "Bedtime"];
const SORT_FIELDS = ["name", "dosage", "type", "frequency", "createdAt"];
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class MedicationValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "MedicationValidationError";
    this.code = "invalid-medication";
  }
}

export function normalizeMedicationInput(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new MedicationValidationError("Enter medication details and try again.");
  }
  if (
    typeof input.name !== "string" ||
    typeof input.dosage !== "string" ||
    typeof input.type !== "string" ||
    typeof input.frequency !== "string" ||
    (input.notes != null && typeof input.notes !== "string")
  ) {
    throw new MedicationValidationError("Medication details must use the expected text fields.");
  }

  const name = input.name.trim();
  const dosage = input.dosage.trim();
  const type = input.type.trim();
  const frequency = input.frequency.trim();
  const notes = input.notes?.trim() || "";

  if (!name) throw new MedicationValidationError("Enter a medication name.");
  if (name.length > 120) {
    throw new MedicationValidationError("Medication name must be 120 characters or fewer.");
  }
  if (!dosage) throw new MedicationValidationError("Enter a dosage.");
  if (dosage.length > 80) {
    throw new MedicationValidationError("Dosage must be 80 characters or fewer.");
  }
  if (!MEDICATION_TYPES.includes(type)) {
    throw new MedicationValidationError("Choose a valid medication type.");
  }
  if (!MEDICATION_FREQUENCIES.includes(frequency)) {
    throw new MedicationValidationError("Choose a valid medication frequency.");
  }
  if (notes.length > 500) {
    throw new MedicationValidationError("Notes must be 500 characters or fewer.");
  }

  return { name, dosage, type, frequency, notes };
}

export function normalizeMedicationId(id) {
  if (typeof id !== "string" || !UUID_PATTERN.test(id)) {
    throw new MedicationValidationError("The medication record ID is invalid.");
  }
  return id;
}

export function normalizeMedicationListOptions(options = {}) {
  if (!options || typeof options !== "object" || Array.isArray(options)) {
    throw new MedicationValidationError("Medication list options are invalid.");
  }

  const limit = options.limit ?? 50;
  const offset = options.offset ?? 0;
  const searchValue = options.search ?? "";
  const type = options.type ?? "";
  const frequency = options.frequency ?? "";
  const sortBy = options.sortBy ?? "createdAt";
  const sortOrder = options.sortOrder ?? "desc";

  if (typeof searchValue !== "string") {
    throw new MedicationValidationError("Search text must be a string.");
  }
  const search = searchValue.trim();
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new MedicationValidationError("Page size must be between 1 and 100.");
  }
  if (!Number.isInteger(offset) || offset < 0) {
    throw new MedicationValidationError("Page offset must be zero or greater.");
  }
  if (search.length > 120) {
    throw new MedicationValidationError("Search text must be 120 characters or fewer.");
  }
  if (type && !MEDICATION_TYPES.includes(type)) {
    throw new MedicationValidationError("Choose a valid medication type filter.");
  }
  if (frequency && !MEDICATION_FREQUENCIES.includes(frequency)) {
    throw new MedicationValidationError("Choose a valid frequency filter.");
  }
  if (!SORT_FIELDS.includes(sortBy)) {
    throw new MedicationValidationError("Choose a supported medication sort field.");
  }
  if (sortOrder !== "asc" && sortOrder !== "desc") {
    throw new MedicationValidationError("Sort order must be ascending or descending.");
  }

  return { limit, offset, search, type, frequency, sortBy, sortOrder };
}

export function filterMedications(medications, { search = "", type = "", frequency = "" } = {}) {
  if (!Array.isArray(medications)) {
    throw new MedicationValidationError("Medication records must be provided as a list.");
  }
  if (typeof search !== "string" || typeof type !== "string" || typeof frequency !== "string") {
    throw new MedicationValidationError("Medication filters must be text values.");
  }

  const normalizedSearch = search.trim().toLocaleLowerCase();

  return medications.filter((medication) => (
    (!normalizedSearch || medication.name.toLocaleLowerCase().includes(normalizedSearch)) &&
    (!type || medication.type === type) &&
    (!frequency || medication.frequency === frequency)
  ));
}

export function sortMedications(medications, { sortBy = "createdAt", sortOrder = "desc" } = {}) {
  if (!Array.isArray(medications)) {
    throw new MedicationValidationError("Medication records must be provided as a list.");
  }
  if (!SORT_FIELDS.includes(sortBy) || (sortOrder !== "asc" && sortOrder !== "desc")) {
    throw new MedicationValidationError("Medication sort options are invalid.");
  }

  const direction = sortOrder === "asc" ? 1 : -1;
  return [...medications].sort((left, right) => (
    direction * String(left[sortBy] ?? "").localeCompare(String(right[sortBy] ?? ""))
  ));
}
