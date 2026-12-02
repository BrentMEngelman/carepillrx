import express from "express";
import { verifyFirebaseIdToken } from "./auth/firebaseTokens.js";
import { getMongoDatabase } from "./db/mongoClient.js";
import {
  apiErrorHandler,
  asyncHandler,
  notFoundHandler,
} from "./errors.js";
import { createRequireAuth } from "./middleware/requireAuth.js";
import { createMedicationsRouter } from "./routes/medications.js";
import { createProfilesRouter } from "./routes/profiles.js";

export function createApp({
  getDatabase = getMongoDatabase,
  verifyIdToken = verifyFirebaseIdToken,
} = {}) {
  const app = express();
  const requireAuth = createRequireAuth(verifyIdToken);

  app.disable("x-powered-by");
  app.use(express.json({ limit: "32kb" }));

  app.get(
    "/api/health",
    asyncHandler(async (req, res) => {
      const database = await getDatabase();
      await database.command({ ping: 1 });
      res.json({ status: "ok", database: "connected" });
    }),
  );

  app.use("/api/profile", requireAuth, createProfilesRouter(getDatabase));
  app.use(
    "/api/medications",
    requireAuth,
    createMedicationsRouter(getDatabase),
  );
  app.use("/api", notFoundHandler);
  app.use(apiErrorHandler);

  return app;
}
