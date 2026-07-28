import {
  createWorkerProfile,
  searchWorkers,
} from "../controllers/workercontroller.js";
import express from "express";

const router = express.Router();

router.post("/create", createWorkerProfile);
router.get("/search", searchWorkers);

export default router;
