import { useState } from "react";
import { LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useAuth } from "../auth/useAuth";

export default function PageAccount({ user, highContrast }) {
  const { signOut } = useAuth();
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSignOut() {
    setErrorMessage("");
    try {
      await signOut();
    } catch (error) {
      setErrorMessage(error.message || "Unable to sign out. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-xl py-8">
      <section className={`space-y-6 rounded-2xl border p-6 ${highContrast ? "bg-zinc-900 border-yellow-500" : "bg-white border-slate-200 shadow-sm"}`}>
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
            <UserRound size={22} />
          </div>
          <h2 className="mt-4 text-2xl font-bold">Your account</h2>
          <p className="mt-1 text-sm opacity-75">Manage your CarePill Rx sign-in.</p>
        </div>

        <div className={`rounded-xl border p-4 ${highContrast ? "border-zinc-700 bg-black" : "border-slate-200 bg-slate-50"}`}>
          <p className="text-xs font-bold uppercase tracking-wider opacity-60">Signed in as</p>
          <p className="mt-1 text-lg font-semibold">{user.displayName || "CarePill Rx patient"}</p>
          <p className="text-sm opacity-75">{user.email}</p>
        </div>

        <div className={`flex gap-3 rounded-xl p-4 text-sm leading-6 ${highContrast ? "bg-zinc-800" : "bg-emerald-50 text-emerald-950"}`}>
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <p>
            Sign-in is managed by Firebase Authentication. Your account profile
            and medication entries are sent to the server-side MongoDB service
            under your signed-in account. This preview has not been evaluated for production
            clinical use; do not enter real or sensitive health information. No
            HIPAA-compliance claim is made.
          </p>
        </div>

        {errorMessage && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
            {errorMessage}
          </p>
        )}

        <button
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <LogOut size={17} /> Sign out
        </button>
      </section>
    </div>
  );
}
