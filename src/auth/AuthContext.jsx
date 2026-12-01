import {
  useEffect,
  useMemo,
  useState,
} from "react";
import { firebaseConfigured } from "../firebase/config";
import { AuthContext } from "./context";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [loading, setLoading] = useState(firebaseConfigured);

  useEffect(() => {
    if (!firebaseConfigured) {
      return undefined;
    }

    let active = true;
    let unsubscribe = () => {};

    import("../firebase/runtime")
      .then(({ observeAuthState }) => {
        if (!active) return;
        unsubscribe = observeAuthState(
          (nextUser) => {
            setUser(nextUser);
            setAuthError(null);
            setLoading(false);
          },
          (error) => {
            console.error("Firebase auth state could not be loaded.", error);
            setAuthError(error);
            setLoading(false);
          },
        );
      })
      .catch((error) => {
        console.error("Firebase could not be initialized.", error);
        setAuthError(error);
        setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      authError,
      firebaseConfigured,
      async signIn(email, password) {
        if (!firebaseConfigured) {
          throw new Error("Firebase Authentication is not configured.");
        }
        const runtime = await import("../firebase/runtime");
        return runtime.signIn(email, password);
      },
      async signUp(displayName, email, password) {
        if (!firebaseConfigured) throw new Error("Firebase is not configured.");
        if (!displayName.trim()) throw new Error("Enter your name to create an account.");
        const runtime = await import("../firebase/runtime");
        return runtime.signUp(displayName, email, password);
      },
      async resetPassword(email) {
        if (!firebaseConfigured) {
          throw new Error("Firebase Authentication is not configured.");
        }
        const runtime = await import("../firebase/runtime");
        return runtime.resetPassword(email);
      },
      async signOut() {
        if (!firebaseConfigured) {
          throw new Error("Firebase Authentication is not configured.");
        }
        const runtime = await import("../firebase/runtime");
        return runtime.signOut();
      },
    }),
    [user, loading, authError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
