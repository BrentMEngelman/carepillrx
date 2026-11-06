import React from 'react';

export default function NavTab({ id, label, icon: Icon, active, onClick, badgeCount, highContrast }) {
  return (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm whitespace-nowrap transition ${
        active
          ? (highContrast ? 'bg-yellow-400 text-black font-bold' : 'bg-emerald-600 text-white')
          : (highContrast ? 'text-yellow-300 hover:bg-zinc-800' : 'text-slate-600 hover:bg-slate-100')
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
      {badgeCount > 0 && (
        <span className="ml-1 px-2 py-0.5 text-xs font-bold bg-red-600 text-white rounded-full">
          {badgeCount}
        </span>
      )}
    </button>
  );
}