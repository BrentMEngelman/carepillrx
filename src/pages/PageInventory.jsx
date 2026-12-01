import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import MedicationEditForm from "../components/MedicationEditForm";

const PageInventory = ({
  medications,
  medicationError,
  isLoading,
  isLoadingMore,
  isSaving,
  hasMore,
  onCreateMedication,
  onUpdateMedication,
  onDeleteMedication,
  onLoadMore,
  highContrast,
}) => {
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [type, setType] = useState("Supplement");
  const [frequency, setFrequency] = useState("Morning");
  const [notes, setNotes] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name || !dosage) return;

    const saved = await onCreateMedication({
      name,
      dosage,
      type,
      frequency,
      notes,
    });

    if (saved) {
      setName("");
      setDosage("");
      setNotes("");
    }
  };

  const handleDelete = (id) => onDeleteMedication(id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Add Medication Form */}
      <div
        className={`p-6 rounded-2xl border h-fit ${highContrast ? "bg-zinc-900 border-yellow-500" : "bg-white border-slate-200 shadow-sm"}`}
      >
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-emerald-600" />
          Add Prescription or Supplement
        </h3>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1">
              Medication / Supplement Name
            </label>
            <input
              type="text"
              placeholder="e.g., Warfarin or Calcium"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? "bg-black border-yellow-500 text-yellow-300" : "bg-white border-slate-300"}`}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1">
              Dosage
            </label>
            <input
              type="text"
              placeholder="e.g., 5mg, 500IU"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              maxLength={80}
              className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? "bg-black border-yellow-500 text-yellow-300" : "bg-white border-slate-300"}`}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? "bg-black border-yellow-500 text-yellow-300" : "bg-white border-slate-300"}`}
              >
                <option value="Supplement">Supplement</option>
                <option value="Prescription">Prescription</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? "bg-black border-yellow-500 text-yellow-300" : "bg-white border-slate-300"}`}
              >
                <option value="Morning">Morning</option>
                <option value="Noon">Noon</option>
                <option value="Evening">Evening</option>
                <option value="Bedtime">Bedtime</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1">
              Instructions / Notes
            </label>
            <input
              type="text"
              placeholder="Take with food, water, etc."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={500}
              className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? "bg-black border-yellow-500 text-yellow-300" : "bg-white border-slate-300"}`}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || isSaving}
            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition ${
              highContrast
                ? "bg-yellow-400 text-black"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            <Plus className="w-5 h-5" /> {isSaving ? "Saving…" : "Add to Pill List"}
          </button>
        </form>
      </div>

      {/* Medication List */}
      <div className="lg:col-span-2 space-y-4">
        <h3 className="text-xl font-bold">
          Current Active Medications & Vitamins ({medications.length})
        </h3>
        {isLoading ? (
          <p role="status" className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            Loading your saved medication list…
          </p>
        ) : medicationError && medications.length === 0 ? (
          <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            Your medication list is unavailable until the connection is restored.
            Use the retry control above.
          </p>
        ) : medications.length === 0 ? (
          <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            No medications have been saved to this account yet.
          </p>
        ) : (
          <div className="space-y-3">
            {medications.map((med) => (
              <div
                key={med.id}
                className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                  highContrast
                    ? "bg-zinc-900 border-yellow-500/50"
                    : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                {editingId === med.id ? (
                  <MedicationEditForm
                    medication={med}
                    onSave={onUpdateMedication}
                    onCancel={() => setEditingId(null)}
                    isSaving={isSaving}
                    highContrast={highContrast}
                  />
                ) : (
                  <>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg">{med.name}</span>
                        <span className="text-sm font-semibold opacity-75">
                          ({med.dosage})
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded font-semibold ${
                            med.type === "Prescription"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {med.type}
                        </span>
                      </div>
                      <div className="text-xs opacity-75 flex gap-4">
                        <span>
                          Schedule: <strong>{med.frequency}</strong>
                        </span>
                        {med.notes && <span>Notes: {med.notes}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingId(med.id)}
                        disabled={isSaving}
                        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label={`Edit ${med.name}`}
                      >
                        <Pencil className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(med.id)}
                        disabled={isSaving}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label={`Remove ${med.name}`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
        {hasMore && !isLoading && (
          <button
            type="button"
            onClick={onLoadMore}
            disabled={isLoadingMore || isSaving}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoadingMore ? "Loading more…" : "Load more medications"}
          </button>
        )}
      </div>
    </div>
  );
};

export default PageInventory;