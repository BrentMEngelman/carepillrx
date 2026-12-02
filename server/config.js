import "dotenv/config";

const REQUIRED_DATABASE_KEYS = [
  "DATABASE_HOST",
  "DATABASE_NAME",
  "DATABASE_USER",
  "DATABASE_PASSWORD",
];

export function getServerConfig(env = process.env) {
  const missing = REQUIRED_DATABASE_KEYS.filter(
    (key) => typeof env[key] !== "string" || !env[key].trim(),
  );
  const firebaseProjectId = (
    env.VITE_FIREBASE_PROJECT_ID ||
    env.GOOGLE_CLOUD_PROJECT ||
    ""
  ).trim();

  if (!firebaseProjectId) {
    missing.push("VITE_FIREBASE_PROJECT_ID or GOOGLE_CLOUD_PROJECT");
  }
  if (missing.length) {
    throw new Error(
      `Missing required server environment variables: ${missing.join(", ")}. ` +
        "Set them in the server environment; database values must not use the VITE_ prefix.",
    );
  }

  const host = env.DATABASE_HOST.trim();
  const databaseName = env.DATABASE_NAME.trim();
  const port = Number(env.PORT || 3001);

  if (!/^[a-zA-Z0-9.-]+$/.test(host)) {
    throw new Error(
      "DATABASE_HOST must be a hostname without a scheme or port.",
    );
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(databaseName)) {
    throw new Error("DATABASE_NAME contains unsupported characters.");
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  return Object.freeze({
    databaseHost: host,
    databaseName: databaseName,
    databaseUser: env.DATABASE_USER,
    databasePassword: env.DATABASE_PASSWORD,
    firebaseProjectId: env.VITE_FIREBASE_PROJECT_ID || env.GOOGLE_CLOUD_PROJECT,
    port,
  });
}

export function buildMongoUri(config) {
  const user = encodeURIComponent(config.databaseUser);
  const password = encodeURIComponent(config.databasePassword);
  const databaseName = encodeURIComponent(config.databaseName);

  return (
    `mongodb://${user}:${password}@${config.databaseHost}:443/${databaseName}` +
    "?loadBalanced=true&tls=true&authMechanism=SCRAM-SHA-256&retryWrites=false"
  );
}
