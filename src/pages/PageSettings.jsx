import React from 'react';

export default function PageSettings({ highContrast, setHighContrast, largeText, setLargeText }) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">App & Accessibility Settings</h2>

      <div className={`p-6 rounded-2xl border space-y-6 ${highContrast ? 'bg-zinc-900 border-yellow-500' : 'bg-white border-slate-200 shadow-sm'}`}>
        <h3 className="text-lg font-bold border-b pb-2">Display & Senior Accessibility</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold">High-Contrast Theme</p>
            <p className="text-xs opacity-75">Optimizes background contrast for high readability and visual impairment support.</p>
          </div>
          <button 
            onClick={() => setHighContrast(!highContrast)}
            className={`px-4 py-2 rounded-xl font-bold text-sm ${highContrast ? 'bg-yellow-400 text-black' : 'bg-slate-200 text-slate-800'}`}
          >
            {highContrast ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold">Enlarged Typography</p>
            <p className="text-xs opacity-75">Increases base font size across all schedule screens.</p>
          </div>
          <button 
            onClick={() => setLargeText(!largeText)}
            className={`px-4 py-2 rounded-xl font-bold text-sm ${largeText ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-800'}`}
          >
            {largeText ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    </div>
  );
}