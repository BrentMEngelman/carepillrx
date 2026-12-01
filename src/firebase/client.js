import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import firebaseConfig, { firebaseConfigured } from "./config";

const existingApp = getApps().find((firebaseApp) => firebaseApp.name === "[DEFAULT]");
const app = firebaseConfigured
  ? existingApp || initializeApp(firebaseConfig)
  : null;

export { app };
export const auth = app ? getAuth(app) : null;
