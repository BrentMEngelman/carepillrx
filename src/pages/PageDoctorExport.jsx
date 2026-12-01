import { Info, Printer } from "lucide-react";

export default function PageDoctorExport({ medications, warnings, user, highContrast }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <section className={`h-fit space-y-4 rounded-2xl border p-6 ${highContrast ? "bg-zinc-900 border-yellow-500" : "bg-white border-slate-200 shadow-sm"}`}>
        <div>
          <h3 className="text-xl font-bold">Medication summary preview</h3>
          <p className="mt-1 text-sm opacity-75">
            Provider delivery is not connected. Nothing on this page is sent to
            a doctor, pharmacy, or other service.
          </p>
        </div>

        <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="flex items-center gap-2 font-semibold">
            <Info className="h-4 w-4" /> Preview only
          </p>
          <p className="text-xs leading-5">
            This summary uses account entries and may be incomplete or
            inaccurate. It is not a verified medical record or clinical advice.
            Do not use it to make treatment decisions or send it to a care
            provider.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p>{medications.length} medication entries shown.</p>
          <p className="mt-1">{warnings.length} potential interaction alerts shown.</p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 py-2.5 text-sm font-semibold transition hover:bg-slate-50"
        >
          <Printer className="h-4 w-4" /> Print medication preview
        </button>
      </section>

      <section className={`space-y-4 rounded-2xl border p-6 ${highContrast ? "bg-zinc-950 border-zinc-800" : "bg-slate-50 border-slate-200"}`}>
        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Account data preview
        </h4>

        <div className="space-y-4 rounded-xl border border-slate-300 bg-white p-6 text-sm text-slate-800 shadow-sm">
          <div className="flex items-start justify-between border-b pb-3">
            <div>
              <h2 className="text-lg font-bold">MEDICATION SUMMARY PREVIEW</h2>
              <p className="text-xs text-slate-500">
                Account: {user.displayName || user.email || "Signed-in account"}
              </p>
            </div>
            <span className="rounded bg-slate-100 px-2 py-1 font-mono text-xs">
              Date: {new Date().toLocaleDateString()}
            </span>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Medication entries
            </h3>
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th className="p-1.5">Name</th>
                  <th className="p-1.5">Dose</th>
                  <th className="p-1.5">Type</th>
                  <th className="p-1.5">Time</th>
                </tr>
              </thead>
              <tbody>
                {medications.map((medication) => (
                  <tr key={medication.id} className="border-b">
                    <td className="p-1.5 font-bold">{medication.name}</td>
                    <td className="p-1.5">{medication.dosage}</td>
                    <td className="p-1.5">{medication.type}</td>
                    <td className="p-1.5">{medication.frequency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {warnings.length > 0 && (
            <div className="border-t pt-2">
              <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-red-600">
                Potential warnings (not clinical advice)
              </h3>
              <ul className="list-disc space-y-1 pl-4 text-xs text-red-700">
                {warnings.map((warning) => (
                  <li key={warning.id}>
                    <strong>{warning.title}:</strong> {warning.detected[0]} +{" "}
                    {warning.detected[1]}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
