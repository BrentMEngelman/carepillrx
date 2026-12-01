import { Router } from "express";
import { ApiError, asyncHandler } from "../errors.js";
import { createMongoProfilesRepository } from "../repositories/mongoProfilesRepository.js";

export function createProfilesRouter(getDatabase) {
  const router = Router();

  router.put(
    "/",
    asyncHandler(async (req, res) => {
      const displayName = req.body?.displayName;
      if (
        typeof displayName !== "string" ||
        !displayName.trim() ||
        displayName.trim().length > 100
      ) {
        throw new ApiError(
          400,
          "invalid-profile",
          "Enter a display name of 1 to 100 characters.",
        );
      }

      const repository = createMongoProfilesRepository(
        (await getDatabase()).collection("users"),
      );
      const profile = await repository.upsertPatientProfile({
        uid: req.user.uid,
        email: typeof req.user.email === "string" ? req.user.email : "",
        displayName: displayName.trim(),
      });
      res.json({ data: profile });
    }),
  );

  return router;
}
