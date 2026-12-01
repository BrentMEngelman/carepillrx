import { createApp } from "./app.js";
import { getServerConfig } from "./config.js";
import { closeMongoDatabase, getMongoDatabase } from "./db/mongoClient.js";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export async function startServer() {
  const config = getServerConfig();
  await getMongoDatabase();

  const server = createApp().listen(config.port, "0.0.0.0", () => {
    console.info(`CarePill Rx API listening on port ${config.port}.`);
  });

  let stopping = false;
  async function shutdown(signal) {
    if (stopping) return;
    stopping = true;
    console.info(`Shutting down API after ${signal}.`);
    try {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
      await closeMongoDatabase();
    } catch (error) {
      console.error("API shutdown failed.", {
        errorName: error?.name || "Error",
        errorCode: error?.code,
      });
      process.exitCode = 1;
    }
  }

  process.once("SIGINT", () => void shutdown("SIGINT"));
  process.once("SIGTERM", () => void shutdown("SIGTERM"));
  return server;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  startServer().catch((error) => {
    console.error("API startup failed.", {
      message: error.message,
      code: error.code,
    });
    process.exitCode = 1;
  });
}
