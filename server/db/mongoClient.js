import { MongoClient } from "mongodb";
import { buildMongoUri, getServerConfig } from "../config.js";

let client;
let database;
let connectionPromise;

function getConnectionFailure(error) {
  const errorMessage = error?.message?.toLowerCase() || "";

  if (
    error?.code === 18 ||
    error?.code === 8000 ||
    errorMessage.includes("authentication failed") ||
    errorMessage.includes("auth error")
  ) {
    return {
      code: "database-authentication-failed",
      message: "MongoDB authentication failed. Verify the server credentials.",
    };
  }

  if (error?.code === 13) {
    return {
      code: "database-permission-denied",
      message: "MongoDB credentials lack the required database permissions.",
    };
  }

  if (error?.name?.includes("Timeout") || errorMessage.includes("timed out")) {
    return {
      code: "database-timeout",
      message: "MongoDB connection timed out. Verify the endpoint and network.",
    };
  }

  return {
    code: "database-unavailable",
    message: "MongoDB is unavailable. Verify the endpoint and try again.",
  };
}

export class DatabaseConnectionError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "DatabaseConnectionError";
    this.code = code;
  }
}

export async function getMongoDatabase() {
  if (database) return database;
  if (connectionPromise) return connectionPromise;

  connectionPromise = Promise.resolve().then(async () => {
    let candidate;
    try {
      const config = getServerConfig();
      candidate = new MongoClient(buildMongoUri(config), {
        maxPoolSize: 10,
        minPoolSize: 0,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        retryReads: true,
        retryWrites: false,
      });
      await candidate.connect();
      const connectedDatabase = candidate.db(config.databaseName);
      await connectedDatabase.command({ ping: 1 });

      client = candidate;
      database = connectedDatabase;
      console.info("MongoDB connection initialized.");
      return database;
    } catch (error) {
      if (!candidate) throw error;
      const failure = getConnectionFailure(error);
      console.error("MongoDB connection initialization failed.", {
        code: failure.code,
        errorName: error?.name || "Error",
        errorCode: error?.code,
      });
      try {
        await candidate.close();
      } catch (closeError) {
        console.error("MongoDB client cleanup failed.", {
          errorName: closeError?.name || "Error",
          errorCode: closeError?.code,
        });
      }
      throw new DatabaseConnectionError(failure.code, failure.message);
    } finally {
      connectionPromise = undefined;
    }
  });

  return connectionPromise;
}

export async function closeMongoDatabase() {
  if (connectionPromise) await connectionPromise;
  const activeClient = client;
  client = undefined;
  database = undefined;
  if (activeClient) await activeClient.close();
}
