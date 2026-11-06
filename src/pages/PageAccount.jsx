import React, { useState } from 'react';
import { User } from 'lucide-react';
import { DummyAPI } from '../api/dummyApi';

export default function PageAccount({ user, setUser, highContrast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const authUser = await DummyAPI.loginWithFirebase(email, password);
    setUser(authUser);
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <div className={`p-6 rounded-2xl border space-y-6 ${highContrast ? 'bg-zinc-900 border-yellow-500' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold">Firebase Auth Account</h2>
          <p className="text-sm opacity-75">Sign in to sync your medication schedules across all your mobile and web devices.</p>
        </div>

        {user ? (
          <div className="space-y-4 text-center">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 uppercase font-bold">Signed in as</p>
              <p className="text-lg font-bold mt-1">{user.displayName}</p>
              <p className="text-sm text-slate-600">{user.email}</p>
            </div>
            <button 
              onClick={() => setUser(null)}
              className="w-full py-2.5 rounded-xl border border-red-300 text-red-600 font-semibold text-sm hover:bg-red-50"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">Email Address</label>
              <input 
                type="email" 
                placeholder="senior.care@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? 'bg-black border-yellow-500 text-yellow-300' : 'bg-white border-slate-300'}`}
                required 
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full p-2.5 rounded-lg border text-sm ${highContrast ? 'bg-black border-yellow-500 text-yellow-300' : 'bg-white border-slate-300'}`}
                required 
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition ${
                highContrast ? 'bg-yellow-400 text-black' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {loading ? 'Signing in...' : 'Sign In with Firebase'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}