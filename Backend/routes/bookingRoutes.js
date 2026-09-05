import express from "express";
import {
  createBooking,
  getAllBookings,
  getClientBookings,
  getWorkerBooking,
  acceptBooking,
  completeBooking,
  workerEarnings,
  cancelBooking,
} from "../controllers/bookingcontroller.js";
import {
  authMiddleware,
  authorizedRoles,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/getallbookings", getAllBookings);
router.get(
  "/client/:id",
  authMiddleware,
  authorizedRoles("client"),
  getClientBookings,
);
router.get(
  "/worker/:id",
  authMiddleware,
  authorizedRoles("worker"),
  getWorkerBooking,
);
router.put("/accept/:id", acceptBooking);
router.put("/complete/:id", completeBooking);
router.get(
  "/earnings/:id",
  authMiddleware,
  authorizedRoles("worker"),
  workerEarnings,
);
router.put("/cancel/:id", cancelBooking);
router.post(
  "/create",
  authMiddleware,
  authorizedRoles("client"),
  createBooking,
);
export default router;
