import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "./client";

export function observeAuthState(onUser, onError) {
  return onAuthStateChanged(auth, onUser, onError);
}

export function signIn(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signUp(displayName, email, password) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });

  try {
    const idToken = await credential.user.getIdToken();
    const response = await fetch("/api/profile", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${idToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ displayName }),
    });
    if (!response.ok) {
      throw new Error("The patient profile could not be saved.");
    }
  } catch {
    const profileError = new Error(
      "Your account was created, but its profile could not be initialized.",
    );
    profileError.code = "profile-initialization-failed";
    throw profileError;
  }

  return credential;
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}

export function signOut() {
  return firebaseSignOut(auth);
}
