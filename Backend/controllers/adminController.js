import Profile from "../models/profile.js";
import Worker from "../models/worker.js";
import Booking from "../models/booking.js";
import Review from "../models/review.js";
import mongoose from "mongoose";

// ── GET /admin/stats ──────────────────────────────────────────────────────────
export const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalWorkers,
      totalClients,
      totalBookings,
      pendingBookings,
      acceptedBookings,
      completedBookings,
      cancelledBookings,
      totalReviews,
      ratingAgg,
    ] = await Promise.all([
      Profile.countDocuments(),
      Profile.countDocuments({ role: "worker" }),
      Profile.countDocuments({ role: "client" }),
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "accepted" }),
      Booking.countDocuments({ status: "completed" }),
      Booking.countDocuments({ status: "cancelled" }),
      Review.countDocuments(),
      Review.aggregate([{ $group: { _id: null, avg: { $avg: "$rating" } } }]),
    ]);

    const avgRating = ratingAgg[0]?.avg ? parseFloat(ratingAgg[0].avg.toFixed(2)) : 0;

    return res.status(200).json({
      totalUsers,
      totalWorkers,
      totalClients,
      totalBookings,
      pendingBookings,
      acceptedBookings,
      completedBookings,
      cancelledBookings,
      totalReviews,
      avgRating,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load stats", error: error.message });
  }
};

// ── GET /admin/users ──────────────────────────────────────────────────────────
export const getAdminUsers = async (req, res) => {
  try {
    const { search = "", role = "", page = 1, limit = 10 } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) {
      query.$or = [
        { name:  { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { city:  { $regex: search, $options: "i" } },
      ];
    }
    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const [users, total] = await Promise.all([
      Profile.find(query)
        .select("-password")
        .sort({ _id: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Profile.countDocuments(query),
    ]);
    return res.status(200).json({ users, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load users", error: error.message });
  }
};

// ── DELETE /admin/users/:id ───────────────────────────────────────────────────
export const deleteAdminUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid user ID" });
    if (id === req.user.id)
      return res.status(400).json({ message: "You cannot delete your own account" });
    const user = await Profile.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete user", error: error.message });
  }
};

// ── GET /admin/workers ────────────────────────────────────────────────────────
export const getAdminWorkers = async (req, res) => {
  try {
    const { search = "", city = "", page = 1, limit = 10 } = req.query;
    const query = {};
    if (city) query.city = { $regex: city, $options: "i" };
    if (search) {
      query.$or = [
        { profession: { $regex: search, $options: "i" } },
        { skills:     { $regex: search, $options: "i" } },
        { location:   { $regex: search, $options: "i" } },
      ];
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [workers, total] = await Promise.all([
      Worker.find(query)
        .populate("userId", "name email phone city image")
        .sort({ _id: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Worker.countDocuments(query),
    ]);
    return res.status(200).json({ workers, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load workers", error: error.message });
  }
};

// ── DELETE /admin/workers/:id ─────────────────────────────────────────────────
export const deleteAdminWorker = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid worker ID" });
    const worker = await Worker.findByIdAndDelete(id);
    if (!worker) return res.status(404).json({ message: "Worker not found" });
    return res.status(200).json({ message: "Worker deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete worker", error: error.message });
  }
};

// ── PATCH /admin/workers/:id/availability ─────────────────────────────────────
export const toggleWorkerAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid worker ID" });
    const worker = await Worker.findById(id);
    if (!worker) return res.status(404).json({ message: "Worker not found" });
    worker.availability = !worker.availability;
    await worker.save();
    return res.status(200).json({ message: "Availability updated", availability: worker.availability });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update availability", error: error.message });
  }
};

// ── GET /admin/bookings ───────────────────────────────────────────────────────
export const getAdminBookings = async (req, res) => {
  try {
    const { search = "", status = "", page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    let bookings = await Booking.find(query)
      .populate("clientId", "name email phone")
      .populate({ path: "workerId", populate: { path: "userId", select: "name email" } })
      .sort({ _id: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // client-side search on populated fields
    if (search) {
      const s = search.toLowerCase();
      bookings = bookings.filter((b) =>
        b.clientId?.name?.toLowerCase().includes(s) ||
        b.clientId?.email?.toLowerCase().includes(s) ||
        b.workerId?.userId?.name?.toLowerCase().includes(s) ||
        b.service?.toLowerCase().includes(s)
      );
    }

    const total = await Booking.countDocuments(query);
    return res.status(200).json({ bookings, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load bookings", error: error.message });
  }
};

// ── PATCH /admin/bookings/:id/status ─────────────────────────────────────────
export const updateAdminBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowed = ["pending", "accepted", "completed", "cancelled"];
    if (!allowed.includes(status))
      return res.status(400).json({ message: "Invalid status value" });
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid booking ID" });
    const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    return res.status(200).json({ message: "Booking status updated", booking });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update booking", error: error.message });
  }
};

// ── DELETE /admin/bookings/:id ────────────────────────────────────────────────
export const deleteAdminBooking = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid booking ID" });
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    return res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete booking", error: error.message });
  }
};

// ── GET /admin/reviews ────────────────────────────────────────────────────────
export const getAdminReviews = async (req, res) => {
  try {
    const { search = "", rating = "", page = 1, limit = 10 } = req.query;
    const query = {};
    if (rating) query.rating = parseInt(rating);

    const skip = (parseInt(page) - 1) * parseInt(limit);

    let reviews = await Review.find(query)
      .populate("clientId", "name email")
      .populate({ path: "workerId", populate: { path: "userId", select: "name" } })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    if (search) {
      const s = search.toLowerCase();
      reviews = reviews.filter((r) =>
        r.clientId?.name?.toLowerCase().includes(s) ||
        r.workerId?.userId?.name?.toLowerCase().includes(s) ||
        r.comment?.toLowerCase().includes(s)
      );
    }

    const total = await Review.countDocuments(query);
    return res.status(200).json({ reviews, total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load reviews", error: error.message });
  }
};

// ── DELETE /admin/reviews/:id ─────────────────────────────────────────────────
export const deleteAdminReview = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid review ID" });
    const review = await Review.findByIdAndDelete(id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    return res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete review", error: error.message });
  }
};
