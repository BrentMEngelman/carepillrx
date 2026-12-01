import { Router } from "express";
import { ApiError, asyncHandler } from "../errors.js";
import { createMedicationsService } from "../services/medicationsService.js";

export function createMedicationsRouter(getDatabase) {
  const router = Router();
  const service = createMedicationsService(getDatabase);

  router.get(
    "/",
    asyncHandler(async (req, res) => {
      const medications = await service.list(req.user.uid, req.query);
      res.json({ data: medications });
    }),
  );

  router.post(
    "/",
    asyncHandler(async (req, res) => {
      const medication = await service.create(req.user.uid, req.body);
      res.status(201).json({ data: medication });
    }),
  );

  router.get(
    "/:id",
    asyncHandler(async (req, res) => {
      const medication = await service.get(req.user.uid, req.params.id);
      if (!medication) {
        throw new ApiError(
          404,
          "not-found",
          "That medication could not be found or may no longer be available.",
        );
      }
      res.json({ data: medication });
    }),
  );

  router.put(
    "/:id",
    asyncHandler(async (req, res) => {
      const id = await service.update(
        req.user.uid,
        req.params.id,
        req.body,
      );
      if (!id) {
        throw new ApiError(
          404,
          "not-found",
          "That medication could not be found or may no longer be available.",
        );
      }
      res.json({ data: { id } });
    }),
  );

  router.delete(
    "/:id",
    asyncHandler(async (req, res) => {
      const deleted = await service.delete(req.user.uid, req.params.id);
      if (!deleted) {
        throw new ApiError(
          404,
          "not-found",
          "That medication could not be found or may no longer be available.",
        );
      }
      res.json({ data: { deleted: true } });
    }),
  );

  return router;
}
