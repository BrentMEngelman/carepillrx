import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  LockKeyhole,
  Pill,
  ShieldCheck,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

function readableAuthError(error, operation) {
  if (error.code === "profile-initialization-failed") {
    return "Your account was created, but its profile could not be initialized. Your session is active; please contact support before continuing.";
  }

  const messages = {
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Choose a stronger password with at least 6 characters.",
    "auth/email-already-in-use": "We couldn't create the account. Try signing in or resetting your password.",
    "auth/invalid-credential": "The email or password was not recognized.",
    "auth/user-not-found": "The email or password was not recognized.",
    "auth/wrong-password": "The email or password was not recognized.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
    "auth/network-request-failed": "Network error. Check your connection and try again.",
  };

  return messages[error.code] || error.message || `Unable to ${operation}. Please try again.`;
}

export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const { user, loading, firebaseConfigured, signIn, signUp, resetPassword } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (user && !loading && !busy && !errorMessage) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, loading, busy, errorMessage, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setNotice("");
    setBusy(true);

    try {
      if (resetMode) {
        await resetPassword(email);
        setNotice("If an account exists for that email, a password reset link will be sent.");
      } else if (isSignup) {
        await signUp(name.trim(), email.trim(), password);
        navigate("/dashboard", { replace: true });
      } else {
        await signIn(email.trim(), password);
        navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
      }
    } catch (error) {
      if (resetMode && error.code === "auth/user-not-found") {
        setNotice("If an account exists for that email, a password reset link will be sent.");
      } else {
        setErrorMessage(readableAuthError(error, resetMode ? "send the reset email" : isSignup ? "create your account" : "sign in"));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1fr_0.9fr]">
      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-14">
        <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-emerald-800">
          <ArrowLeft size={16} /> Back to CarePill Rx
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
            <Pill size={24} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">
            {resetMode ? "Account recovery" : isSignup ? "Get started" : "Welcome back"}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {resetMode ? "Reset your password" : isSignup ? "Create your account" : "Sign in to your account"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {resetMode
              ? "Enter the email address linked to your account and we’ll send reset instructions."
              : isSignup
                ? "Create a patient account to access the CarePill Rx dashboard preview."
                : "Enter your details to continue to your dashboard."}
          </p>

          {!resetMode && (
            <div className="mt-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
              <Link to="/login" className={`rounded-lg px-3 py-2.5 text-center transition ${!isSignup ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>
                Sign in
              </Link>
              <Link to="/signup" className={`rounded-lg px-3 py-2.5 text-center transition ${isSignup ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>
                Create account
              </Link>
            </div>
          )}

          {!firebaseConfigured && (
            <div role="status" className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              Authentication is not configured yet. Add the Firebase web app settings to your local <code className="rounded bg-amber-100 px-1">.env</code> file and enable Email/Password sign-in in Firebase Console.
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {isSignup && !resetMode && (
              <div>
                <label htmlFor="displayName" className="mb-1.5 block text-sm font-semibold text-slate-700">Full name</label>
                <input
                  id="displayName"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  maxLength={100}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                  placeholder="Your name"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                placeholder="you@example.com"
              />
            </div>
            {!resetMode && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-semibold text-slate-700">Password</label>
                  {!isSignup && (
                    <button type="button" onClick={() => { setResetMode(true); setErrorMessage(""); setNotice(""); }} className="text-xs font-semibold text-emerald-800 hover:text-emerald-950">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                    placeholder="At least 6 characters"
                  />
                  <button type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 hover:text-slate-700">
                    <Eye size={18} />
                  </button>
                </div>
              </div>
            )}

            {errorMessage && (
              <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-800">
                {errorMessage}
              </div>
            )}
            {notice && (
              <div role="status" className="flex gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-5 text-emerald-900">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                {notice}
              </div>
            )}

            <button
              type="submit"
              disabled={busy || !firebaseConfigured}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? "Please wait…" : resetMode ? "Send reset instructions" : isSignup ? "Create patient account" : "Sign in"}
            </button>
            {resetMode && (
              <button type="button" onClick={() => { setResetMode(false); setNotice(""); setErrorMessage(""); }} className="w-full py-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
                Back to sign in
              </button>
            )}
          </form>

          <p className="mt-7 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">
            Medication entries are configured to save to your signed-in account
            when SQL Connect is available. This preview is not intended for
            real health information and has not been evaluated for production
            clinical use. No HIPAA-compliance claim is made.
          </p>
        </div>
        <p className="text-center text-xs text-slate-400">CarePill Rx · Medication routine preview</p>
      </section>

      <aside className="relative hidden overflow-hidden bg-[#113d32] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-28 top-16 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-8 top-36 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white"><Pill size={23} /></span>
            <span className="text-xl font-bold tracking-tight">CarePill Rx</span>
          </div>
        </div>
        <div className="relative max-w-lg">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-emerald-100">
            <ShieldCheck size={24} />
          </div>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight">A little more clarity for your everyday care.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-emerald-50/75">
            Use a straightforward sign-in to reach an organized dashboard preview. Your access and privacy matter at every step.
          </p>
          <div className="mt-8 flex items-center gap-2 text-xs font-medium text-emerald-100/80">
            <LockKeyhole size={15} /> Firebase Authentication
          </div>
        </div>
        <p className="relative max-w-md text-xs leading-5 text-emerald-50/60">
          Authentication alone does not establish regulatory compliance. This preview is not a clinical record system.
        </p>
      </aside>
    </main>
  );
}
