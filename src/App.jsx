import React, { useState } from "react";
import {
  Pill,
  Calendar,
  ShieldAlert,
  Send,
  User,
  Settings as SettingsIcon,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";

import Header from "./components/Header";
import NavTab from "./components/NavTab";
import PageSchedule from "./pages/PageSchedule";
import PageInventory from "./pages/PageInventory";
import PageSafety from "./pages/PageSafety";
import PageDoctorExport from "./pages/PageDoctorExport";
import PageAccount from "./pages/PageAccount";
import PageSettings from "./pages/PageSettings";

import { INITIAL_MEDICATIONS, checkInteractions } from "./data/initialData";

export default function App() {
  const [currentPage, setCurrentPage] = useState("schedule");
  const [user, setUser] = useState({
    displayName: "Eleanor Vance",
    email: "eleanor.vance@example.com",
  });
  const [medications, setMedications] = useState(INITIAL_MEDICATIONS);
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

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
                Senior Prescription & Supplement Manager
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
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
              label={user ? user.displayName.split(" ")[0] : "Sign In"}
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
                  {activeWarnings.length > 1 ? "s" : ""} shouldn't be scheduled
                  together.
                </p>
              </div>
            </div>
            <span className="text-sm font-semibold flex items-center gap-1">
              Review Safety Hub <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        )}

        {currentPage === "schedule" && (
          <PageSchedule medications={medications} highContrast={highContrast} />
        )}
        {currentPage === "inventory" && (
          <PageInventory
            medications={medications}
            setMedications={setMedications}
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
          <PageAccount
            user={user}
            setUser={setUser}
            highContrast={highContrast}
          />
        )}
        {currentPage === "settings" && (
          <PageSettings
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            largeText={largeText}
            setLargeText={setLargeText}
          />
        )}
      </main>
    </div>
  );
}
