import assert from "node:assert/strict";
import { test } from "node:test";
import { buildMongoUri, getServerConfig } from "../server/config.js";

const validEnvironment = {
  DATABASE_HOST: "database.example.test",
  DATABASE_NAME: "carepillrxdata",
  DATABASE_USER: "patient user",
  DATABASE_PASSWORD: "p@ss/word",
  VITE_FIREBASE_PROJECT_ID: "carepillrx-test",
};

test("server configuration reports missing required values by name", () => {
  assert.throws(
    () => getServerConfig({ ...validEnvironment, DATABASE_PASSWORD: "" }),
    /DATABASE_PASSWORD/,
  );
});

test("MongoDB URI encodes credentials and keeps connection options server-side", () => {
  const config = getServerConfig(validEnvironment);
  const uri = buildMongoUri(config);

  assert.match(uri, /^mongodb:\/\/patient%20user:p%40ss%2Fword@/);
  assert.match(uri, /:443\/carepillrxdata\?/);
  assert.match(uri, /loadBalanced=true&tls=true&authMechanism=SCRAM-SHA-256/);
  assert.doesNotMatch(uri, /retryWrites=true/);
});

test("server configuration rejects URI fragments in the database host", () => {
  assert.throws(
    () => getServerConfig({
      ...validEnvironment,
      DATABASE_HOST: "mongodb://database.example.test",
    }),
    /DATABASE_HOST must be a hostname/,
  );
});
