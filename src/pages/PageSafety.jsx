import React from 'react';
import { CheckCircle, AlertTriangle } from 'lucide-react';

export default function PageSafety({ warnings, highContrast }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Supplement & Drug Interaction Safety Hub</h2>
        <p className="text-sm opacity-75">Automated screening for vitamins and prescriptions scheduled together.</p>
      </div>

      {warnings.length === 0 ? (
        <div className={`p-8 rounded-2xl border text-center space-y-3 ${highContrast ? 'bg-zinc-900 border-green-500' : 'bg-emerald-50 border-emerald-200'}`}>
          <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-xl font-bold text-emerald-900">No Conflict Warnings Found</h3>
          <p className="text-sm text-emerald-700 max-w-md mx-auto">
            Your current pill schedule has no known high-risk supplement/drug conflicts in our rule database.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {warnings.map((warn) => (
            <div 
              key={warn.id}
              className={`p-6 rounded-2xl border space-y-3 ${
                highContrast ? 'bg-zinc-900 border-red-500' : 'bg-red-50 border-red-200 text-red-950'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-7 h-7 text-red-600 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-200 text-red-900">
                      {warn.severity} Risk Warning
                    </span>
                    <h3 className="text-xl font-bold mt-1">{warn.title}</h3>
                  </div>
                </div>
                <div className="text-sm font-bold bg-white/80 px-3 py-1 rounded-lg border border-red-200">
                  {warn.detected[0]} + {warn.detected[1]}
                </div>
              </div>

              <p className="text-sm leading-relaxed">{warn.description}</p>

              <div className="p-3 rounded-xl bg-white/60 border border-red-200/60 text-xs font-semibold">
                <strong>Recommended Action:</strong> {warn.action}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}