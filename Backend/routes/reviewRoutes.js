import express from "express";
import {
  createReview,
  getReviewsByWorker,
  getLatestReviews,
} from "../controllers/reviewcontroller.js";
import {
  authMiddleware,
  authorizedRoles,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create", authMiddleware, authorizedRoles("client"), createReview);
router.get("/latest", getLatestReviews);
router.get("/worker/:workerId", getReviewsByWorker);

export default router;
