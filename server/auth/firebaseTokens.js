import { getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getServerConfig } from "../config.js";

let firebaseApp;

function getFirebaseApp() {
  if (!firebaseApp) {
    const { firebaseProjectId } = getServerConfig();
    firebaseApp =
      getApps()[0] || initializeApp({ projectId: firebaseProjectId });
  }
  return firebaseApp;
}

export function verifyFirebaseIdToken(token) {
  return getAuth(getFirebaseApp()).verifyIdToken(token);
}
