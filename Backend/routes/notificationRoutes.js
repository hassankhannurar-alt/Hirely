import express from "express";
import {
  getMyNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../controllers/notificationController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/my", authMiddleware, getMyNotifications);
router.patch("/:id/read", authMiddleware, markNotificationAsRead);
router.patch("/read-all", authMiddleware, markAllNotificationsAsRead);

export default router;
