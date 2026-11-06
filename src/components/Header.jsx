import React from 'react';
import { Pill, Calendar, ShieldAlert, Send, User, Settings as SettingsIcon } from 'lucide-react';
import NavTab from './NavTab';

export default function Header({ 
  currentPage, 
  setCurrentPage, 
  user, 
  activeWarningsCount, 
  highContrast, 
  setHighContrast, 
  largeText, 
  setLargeText 
}) {
  return (
    <header className={`border-b sticky top-0 z-50 ${highContrast ? 'bg-zinc-900 border-yellow-500' : 'bg-white border-slate-200'}`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${highContrast ? 'bg-yellow-400 text-black' : 'bg-emerald-600 text-white'}`}>
            <Pill className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">CarePill Rx</h1>
            <p className="text-xs opacity-75">Senior Prescription & Supplement Manager</p>
          </div>
        </div>

        {/* Quick Accessibility Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLargeText(!largeText)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              largeText 
                ? (highContrast ? 'bg-yellow-400 text-black' : 'bg-emerald-100 border-emerald-400 text-emerald-900') 
                : (highContrast ? 'border-yellow-500' : 'border-slate-300')
            }`}
          >
            A+ Text Size
          </button>
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              highContrast ? 'bg-yellow-400 text-black border-yellow-500' : 'bg-slate-100 border-slate-300 text-slate-700'
            }`}
          >
            High Contrast
          </button>
        </div>
      </div>

      {/* Global Navigation Tabs */}
      <nav className={`border-t ${highContrast ? 'border-yellow-500/30 bg-zinc-900' : 'border-slate-100 bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 flex overflow-x-auto gap-1 py-1">
          <NavTab id="schedule" label="Daily Schedule" icon={Calendar} active={currentPage === 'schedule'} onClick={setCurrentPage} highContrast={highContrast} />
          <NavTab id="inventory" label="Pill Inventory" icon={Pill} active={currentPage === 'inventory'} onClick={setCurrentPage} highContrast={highContrast} />
          <NavTab 
            id="safety" 
            label={`Safety Hub ${activeWarningsCount > 0 ? `(${activeWarningsCount})` : ''}`} 
            icon={ShieldAlert} 
            active={currentPage === 'safety'} 
            onClick={setCurrentPage} 
            badgeCount={activeWarningsCount}
            highContrast={highContrast} 
          />
          <NavTab id="doctor" label="Doctor Export" icon={Send} active={currentPage === 'doctor'} onClick={setCurrentPage} highContrast={highContrast} />
          <NavTab id="account" label={user ? user.displayName.split(' ')[0] : 'Sign In'} icon={User} active={currentPage === 'account'} onClick={setCurrentPage} highContrast={highContrast} />
          <NavTab id="settings" label="Settings" icon={SettingsIcon} active={currentPage === 'settings'} onClick={setCurrentPage} highContrast={highContrast} />
        </div>
      </nav>
    </header>
  );
}