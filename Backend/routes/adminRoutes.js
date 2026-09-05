import express from "express";
import { authMiddleware, authorizedRoles } from "../middlewares/authMiddleware.js";
import {
  getAdminStats,
  getAdminUsers,
  deleteAdminUser,
  getAdminWorkers,
  deleteAdminWorker,
  toggleWorkerAvailability,
  getAdminBookings,
  updateAdminBookingStatus,
  deleteAdminBooking,
  getAdminReviews,
  deleteAdminReview,
} from "../controllers/adminController.js";

const router = express.Router();

// All admin routes require valid JWT + admin role
router.use(authMiddleware, authorizedRoles("admin"));

router.get("/stats",   getAdminStats);

router.get("/users",         getAdminUsers);
router.delete("/users/:id",  deleteAdminUser);

router.get("/workers",                        getAdminWorkers);
router.delete("/workers/:id",                 deleteAdminWorker);
router.patch("/workers/:id/availability",     toggleWorkerAvailability);

router.get("/bookings",                       getAdminBookings);
router.patch("/bookings/:id/status",          updateAdminBookingStatus);
router.delete("/bookings/:id",                deleteAdminBooking);

router.get("/reviews",                        getAdminReviews);
router.delete("/reviews/:id",                 deleteAdminReview);

export default router;
