import {
  createWorkerProfile,
  searchWorkers,
  getAllWorkers,
  getFeaturedWorkers,
  getWorkerById,
  getWorkerRating,
} from "../controllers/workercontroller.js";
import express from "express";

const router = express.Router();

router.post("/create", createWorkerProfile);
router.get("/search", searchWorkers);
router.get("/all", getAllWorkers);
router.get("/featured", getFeaturedWorkers);
router.get("/:id", getWorkerById);
router.get("/:id/rating", getWorkerRating);

export default router;
