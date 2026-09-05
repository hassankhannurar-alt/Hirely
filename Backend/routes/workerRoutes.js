import {
  createWorkerProfile,
  getMyWorkerProfile,
  updateMyWorkerProfile,
  uploadMyWorkerProfileImage,
  searchWorkers,
  getAllWorkers,
  getFeaturedWorkers,
  getWorkerById,
  getWorkerRating,
} from "../controllers/workercontroller.js";
import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { authMiddleware, authorizedRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  authorizedRoles("worker"),
  createWorkerProfile,
);
router.get("/me", authMiddleware, authorizedRoles("worker"), getMyWorkerProfile);
router.put("/me", authMiddleware, authorizedRoles("worker"), updateMyWorkerProfile);
router.put(
  "/me/image",
  authMiddleware,
  authorizedRoles("worker"),
  upload.single("image"),
  uploadMyWorkerProfileImage,
);
router.get("/search", searchWorkers);
router.get("/all", getAllWorkers);
router.get("/featured", getFeaturedWorkers);
router.get("/:id", getWorkerById);
router.get("/:id/rating", getWorkerRating);

export default router;
