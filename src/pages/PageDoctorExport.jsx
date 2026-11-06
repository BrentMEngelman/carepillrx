import React, { useState } from 'react';
import { Send, Info, Printer } from 'lucide-react';
import { DummyAPI } from '../api/dummyApi';

export default function PageDoctorExport({ medications, warnings, user, highContrast }) {
  const [recipientEmail, setRecipientEmail] = useState('');
  const [doctorName, setDoctorName] = useState('Dr. Smith');
  const [statusMsg, setStatusMsg] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    setIsSending(true);

    const payload = {
      patientName: user ? user.displayName : 'Eleanor Vance',
      doctor: doctorName,
      recipientEmail: recipientEmail,
      medicationsList: medications,
      flaggedWarnings: warnings
    };

    const res = await DummyAPI.sendScheduleToDoctor(payload);
    setIsSending(false);
    setStatusMsg(`Successfully transmitted schedule! Ref ID: ${res.confirmationId}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-zinc-900 border-yellow-500' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Send className="w-5 h-5 text-emerald-600" />
            Send Schedule to Physician
          </h3>
          <p className="text-sm opacity-75">Transmit your full prescription & vitamin inventory directly to your provider.</p>
        </div>

        <form onSubmit={handleSend} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1">Doctor / Clinic Name</label>
            <input 
              type="text" 
              value={doctorName} 
              onChange={(e) => setDoctorName(e.target.value)}
              className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? 'bg-black border-yellow-500 text-yellow-300' : 'bg-white border-slate-300'}`}
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1">Provider Email / Portal Address</label>
            <input 
              type="email" 
              placeholder="drsmith@clinic.org" 
              value={recipientEmail} 
              onChange={(e) => setRecipientEmail(e.target.value)}
              className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? 'bg-black border-yellow-500 text-yellow-300' : 'bg-white border-slate-300'}`}
              required 
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
            <p className="font-bold flex items-center gap-1"><Info className="w-4 h-4" /> Export Summary:</p>
            <p>• {medications.length} total active items will be sent.</p>
            <p>• {warnings.length} flagged conflict alerts included for physician review.</p>
          </div>

          <button 
            type="submit" 
            disabled={isSending}
            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition ${
              highContrast ? 'bg-yellow-400 text-black' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isSending ? 'Transmitting...' : 'Send Schedule Now'}
          </button>
        </form>

        {statusMsg && (
          <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-sm font-semibold">
            {statusMsg}
          </div>
        )}

        <hr className="my-4 border-slate-200" />

        <button 
          onClick={() => window.print()}
          className="w-full py-2.5 rounded-xl border border-slate-300 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-50"
        >
          <Printer className="w-4 h-4" /> Print Hardcopy for Appointment
        </button>
      </div>

      <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-zinc-950 border-zinc-800' : 'bg-slate-50 border-slate-200'}`}>
        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Doctor Report Preview</h4>
        
        <div className="p-6 bg-white border border-slate-300 rounded-xl space-y-4 text-slate-800 shadow-sm text-sm">
          <div className="border-b pb-3 flex justify-between items-start">
            <div>
              <h2 className="font-bold text-lg">PATIENT MEDICATION SUMMARY</h2>
              <p className="text-xs text-slate-500">Patient: {user ? user.displayName : 'Eleanor Vance'}</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">Date: {new Date().toLocaleDateString()}</span>
          </div>

          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">Prescriptions & Supplements List</h3>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b bg-slate-50">
                  <th className="p-1.5">Name</th>
                  <th className="p-1.5">Dose</th>
                  <th className="p-1.5">Type</th>
                  <th className="p-1.5">Time</th>
                </tr>
              </thead>
              <tbody>
                {medications.map(m => (
                  <tr key={m.id} className="border-b">
                    <td className="p-1.5 font-bold">{m.name}</td>
                    <td className="p-1.5">{m.dosage}</td>
                    <td className="p-1.5">{m.type}</td>
                    <td className="p-1.5">{m.frequency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {warnings.length > 0 && (
            <div className="border-t pt-2">
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-600 mb-1">Flagged Potential Warnings</h3>
              <ul className="list-disc pl-4 text-xs space-y-1 text-red-700">
                {warnings.map(w => (
                  <li key={w.id}><strong>{w.title}:</strong> {w.detected[0]} + {w.detected[1]}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}