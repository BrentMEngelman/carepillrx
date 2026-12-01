import { useState } from "react";

export default function MedicationEditForm({
  medication,
  onSave,
  onCancel,
  isSaving,
  highContrast,
}) {
  const [values, setValues] = useState({
    name: medication.name,
    dosage: medication.dosage,
    type: medication.type,
    frequency: medication.frequency,
    notes: medication.notes,
  });
  const fieldClass = `w-full rounded-lg border p-2.5 text-sm ${
    highContrast
      ? "border-yellow-500 bg-black text-yellow-300"
      : "border-slate-300 bg-white"
  }`;

  function setField(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const saved = await onSave(medication.id, values);
    if (saved) onCancel();
  }

  return (
    <form onSubmit={handleSubmit} className="grid w-full gap-3 sm:grid-cols-2">
      <label className="space-y-1 text-xs font-semibold">
        Medication name
        <input
          value={values.name}
          onChange={(event) => setField("name", event.target.value)}
          className={fieldClass}
          maxLength={120}
          required
        />
      </label>
      <label className="space-y-1 text-xs font-semibold">
        Dosage
        <input
          value={values.dosage}
          onChange={(event) => setField("dosage", event.target.value)}
          className={fieldClass}
          maxLength={80}
          required
        />
      </label>
      <label className="space-y-1 text-xs font-semibold">
        Type
        <select
          value={values.type}
          onChange={(event) => setField("type", event.target.value)}
          className={fieldClass}
        >
          <option value="Supplement">Supplement</option>
          <option value="Prescription">Prescription</option>
        </select>
      </label>
      <label className="space-y-1 text-xs font-semibold">
        Frequency
        <select
          value={values.frequency}
          onChange={(event) => setField("frequency", event.target.value)}
          className={fieldClass}
        >
          <option value="Morning">Morning</option>
          <option value="Noon">Noon</option>
          <option value="Evening">Evening</option>
          <option value="Bedtime">Bedtime</option>
        </select>
      </label>
      <label className="space-y-1 text-xs font-semibold sm:col-span-2">
        Instructions / Notes
        <input
          value={values.notes}
          onChange={(event) => setField("notes", event.target.value)}
          className={fieldClass}
          maxLength={500}
        />
      </label>
      <div className="flex gap-2 sm:col-span-2">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving…" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
