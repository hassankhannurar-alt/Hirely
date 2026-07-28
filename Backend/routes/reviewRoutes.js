import express from "express";
import { createReview } from "../controllers/reviewcontroller.js";
import {
  authMiddleware,
  authorizedRoles,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create", createReview);
export default router;
