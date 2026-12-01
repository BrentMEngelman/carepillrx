import { lazy, Suspense } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/useAuth";

const MarketingPage = lazy(() => import("./pages/MarketingPage.jsx"));
const AuthPage = lazy(() => import("./pages/AuthPage.jsx"));
const PatientDashboard = lazy(() => import("./pages/PatientDashboard.jsx"));

function RequireAuth({ children }) {
  const { user, loading, authError } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f8f6] text-sm font-medium text-slate-600">
        Checking your account…
      </div>
    );
  }

  if (authError) {
    return (
      <div
        role="alert"
        className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f4f8f6] px-5 text-center"
      >
        <p className="font-semibold text-slate-800">
          We couldn&apos;t verify your sign-in.
        </p>
        <p className="max-w-md text-sm text-slate-600">{authError.message}</p>
        <Link
          to="/login"
          className="text-sm font-semibold text-emerald-800 underline"
        >
          Return to sign in
        </Link>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="flex min-h-screen items-center justify-center bg-[#f4f8f6] text-sm font-medium text-slate-600"
        >
          Loading CarePill Rx…
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<MarketingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <PatientDashboard />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
