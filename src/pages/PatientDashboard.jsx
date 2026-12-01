import { lazy, Suspense, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  ChevronRight,
  Pill,
  Send,
  Settings as SettingsIcon,
  ShieldAlert,
  User,
} from "lucide-react";
import NavTab from "../components/NavTab";
import { useAuth } from "../auth/useAuth";
import { checkInteractions } from "../data/initialData";
import { useMedications } from "../hooks/useMedications";

const PageSchedule = lazy(() => import("./PageSchedule.jsx"));
const PageInventory = lazy(() => import("./PageInventory.jsx"));
const PageSafety = lazy(() => import("./PageSafety.jsx"));
const PageDoctorExport = lazy(() => import("./PageDoctorExport.jsx"));
const PageAccount = lazy(() => import("./PageAccount.jsx"));
const PageSettings = lazy(() => import("./PageSettings.jsx"));

export default function PatientDashboard() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState("schedule");
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const {
    medications,
    isLoading,
    isLoadingMore,
    isSaving,
    hasMore,
    error: medicationError,
    createMedication,
    updateMedication,
    deleteMedication,
    loadMore,
    refresh,
  } = useMedications();

  const activeWarnings = checkInteractions(medications);

  return (
    <div
      className={`min-h-screen ${highContrast ? "bg-black text-yellow-300" : "bg-slate-50 text-slate-800"} ${largeText ? "text-lg" : "text-base"}`}
    >
      <header
        className={`border-b sticky top-0 z-50 ${highContrast ? "bg-zinc-900 border-yellow-500" : "bg-white border-slate-200"}`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl ${highContrast ? "bg-yellow-400 text-black" : "bg-emerald-600 text-white"}`}
            >
              <Pill className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">CarePill Rx</h1>
              <p className="text-xs opacity-75">
                Medication routine preview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-slate-600 sm:inline">
              {user.displayName || user.email}
            </span>
            <button
              onClick={() => setLargeText(!largeText)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                largeText
                  ? highContrast
                    ? "bg-yellow-400 text-black"
                    : "bg-emerald-100 border-emerald-400 text-emerald-900"
                  : highContrast
                    ? "border-yellow-500"
                    : "border-slate-300"
              }`}
            >
              A+ Text Size
            </button>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                highContrast
                  ? "bg-yellow-400 text-black border-yellow-500"
                  : "bg-slate-100 border-slate-300 text-slate-700"
              }`}
            >
              High Contrast
            </button>
          </div>
        </div>

        <nav
          className={`border-t ${highContrast ? "border-yellow-500/30 bg-zinc-900" : "border-slate-100 bg-white"}`}
        >
          <div className="max-w-6xl mx-auto px-4 flex overflow-x-auto gap-1 py-1">
            <NavTab
              id="schedule"
              label="Daily Schedule"
              icon={Calendar}
              active={currentPage === "schedule"}
              onClick={setCurrentPage}
              highContrast={highContrast}
            />
            <NavTab
              id="inventory"
              label="Pill Inventory"
              icon={Pill}
              active={currentPage === "inventory"}
              onClick={setCurrentPage}
              highContrast={highContrast}
            />
            <NavTab
              id="safety"
              label={`Safety Hub ${activeWarnings.length > 0 ? `(${activeWarnings.length})` : ""}`}
              icon={ShieldAlert}
              active={currentPage === "safety"}
              onClick={setCurrentPage}
              badgeCount={activeWarnings.length}
              highContrast={highContrast}
            />
            <NavTab
              id="doctor"
              label="Doctor Export"
              icon={Send}
              active={currentPage === "doctor"}
              onClick={setCurrentPage}
              highContrast={highContrast}
            />
            <NavTab
              id="account"
              label={user.displayName?.split(" ")[0] || "Account"}
              icon={User}
              active={currentPage === "account"}
              onClick={setCurrentPage}
              highContrast={highContrast}
            />
            <NavTab
              id="settings"
              label="Settings"
              icon={SettingsIcon}
              active={currentPage === "settings"}
              onClick={setCurrentPage}
              highContrast={highContrast}
            />
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Account data preview:</strong> Medication entries are sent to
          the server-side MongoDB service under your signed-in account. This
          preview has not been evaluated for production
          clinical use; do not enter real or sensitive health information. No
          HIPAA-compliance claim is made.
          {medicationError && (
            <div className="mt-3 flex flex-wrap items-center gap-3" role="alert">
              <span>{medicationError}</span>
              <button
                type="button"
                onClick={refresh}
                className="font-semibold underline"
                disabled={isLoading}
              >
                {isLoading ? "Retrying…" : "Try again"}
              </button>
            </div>
          )}
        </div>

        {activeWarnings.length > 0 && currentPage !== "safety" && (
          <div
            onClick={() => setCurrentPage("safety")}
            className={`mb-6 p-4 rounded-xl border flex items-center justify-between cursor-pointer transition ${
              highContrast
                ? "bg-red-950 border-red-500 text-white"
                : "bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 animate-bounce" />
              <div>
                <p className="font-bold">Interaction Warning Detected!</p>
                <p className="text-sm opacity-90">
                  {activeWarnings.length} supplement/prescription pair
                  {activeWarnings.length > 1 ? "s" : ""} shouldn&apos;t be
                  scheduled together.
                </p>
              </div>
            </div>
            <span className="text-sm font-semibold flex items-center gap-1">
              Review Safety Hub <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        )}

        <Suspense
          fallback={
            <div
              role="status"
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600"
            >
              Loading dashboard panel…
            </div>
          }
        >
          {currentPage === "schedule" && (
            <PageSchedule
              medications={medications}
              medicationError={medicationError}
              isLoading={isLoading}
              isLoadingMore={isLoadingMore}
              isSaving={isSaving}
              hasMore={hasMore}
              onCreateMedication={createMedication}
              onUpdateMedication={updateMedication}
              onDeleteMedication={deleteMedication}
              onLoadMore={loadMore}
              highContrast={highContrast}
            />
          )}
          {currentPage === "inventory" && (
            <PageInventory
              medications={medications}
              medicationError={medicationError}
              isLoading={isLoading}
              isLoadingMore={isLoadingMore}
              isSaving={isSaving}
              hasMore={hasMore}
              onCreateMedication={createMedication}
              onUpdateMedication={updateMedication}
              onDeleteMedication={deleteMedication}
              onLoadMore={loadMore}
              highContrast={highContrast}
            />
          )}
          {currentPage === "safety" && (
            <PageSafety warnings={activeWarnings} highContrast={highContrast} />
          )}
          {currentPage === "doctor" && (
            <PageDoctorExport
              medications={medications}
              warnings={activeWarnings}
              user={user}
              highContrast={highContrast}
            />
          )}
          {currentPage === "account" && (
            <PageAccount user={user} highContrast={highContrast} />
          )}
          {currentPage === "settings" && (
            <PageSettings
              highContrast={highContrast}
              setHighContrast={setHighContrast}
              largeText={largeText}
              setLargeText={setLargeText}
            />
          )}
        </Suspense>
      </main>
    </div>
  );
}
