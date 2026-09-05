import mongoose from "mongoose";
import Review from "../models/review.js";
import Worker from "../models/worker.js";
import Booking from "../models/booking.js";

const updateWorkerReviewStats = async (workerId) => {
  const reviews = await Review.find({ workerId });
  const total = reviews.reduce((acc, item) => acc + item.rating, 0);
  const avgRating = reviews.length
    ? Number((total / reviews.length).toFixed(2))
    : 0;

  const worker = await Worker.findById(workerId);
  if (!worker) {
    throw new Error("Worker not found!");
  }

  worker.rating = avgRating;
  worker.numReviews = reviews.length;
  worker.featured =
    worker.rating >= 4.8 && worker.numReviews >= 5 && worker.availability;

  await worker.save();

  return { worker, avgRating, totalReviews: reviews.length };
};

export const createReview = async (req, res) => {
  try {
    const clientId = req.user?.id;
    const { workerId, rating, comment } = req.body;

    if (!clientId) {
      return res.status(401).json({ message: "Authentication required." });
    }

    if (!workerId || !rating) {
      return res.status(400).json({ message: "Review data missing!" });
    }

    const safeRating = Number(rating);
    if (!Number.isFinite(safeRating) || safeRating < 1 || safeRating > 5) {
      return res.status(400).json({
        message: "Rating must be a number between 1 and 5.",
      });
    }

    if (!mongoose.isValidObjectId(workerId)) {
      return res.status(400).json({ message: "Invalid worker id." });
    }

    const worker = await Worker.findById(workerId);
    if (!worker) {
      return res.status(404).json({ message: "Worker not found!" });
    }

    const alreadyReviewed = await Review.findOne({ clientId, workerId });
    if (alreadyReviewed) {
      return res.status(400).json({
        message: "You have already reviewed this worker.",
      });
    }

    const hasCompletedBooking = await Booking.exists({
      clientId,
      workerId,
      status: "completed",
    });

    if (!hasCompletedBooking) {
      return res.status(403).json({
        message:
          "You can only review a worker after completing a booking with them.",
      });
    }

    const review = await Review.create({
      clientId,
      workerId,
      rating: safeRating,
      comment: comment?.trim() || "",
    });

    const { worker: updatedWorker } = await updateWorkerReviewStats(workerId);

    return res.status(201).json({
      message: "Review added successfully.",
      review,
      worker: updatedWorker,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Could not create review.",
      error: error.message,
    });
  }
};

export const getReviewsByWorker = async (req, res) => {
  try {
    const { workerId } = req.params;

    const reviews = await Review.find({ workerId })
      .populate("clientId", "name image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getLatestReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("clientId", "name image")
      .populate({
        path: "workerId",
        select: "profession profileImage userId",
        populate: {
          path: "userId",
          select: "name",
        },
      })
      .sort({ createdAt: -1 })
      .limit(6);

    const shaped = reviews.map((review) => ({
      _id: review._id,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
      client: {
        name: review.clientId?.name || "Anonymous",
        profileImage: review.clientId?.image || "",
      },
      worker: {
        name: review.workerId?.userId?.name || "Professional Worker",
        profession: review.workerId?.profession || "Skilled Worker",
        profileImage: review.workerId?.profileImage || "",
      },
    }));

    return res.status(200).json({
      success: true,
      count: shaped.length,
      reviews: shaped,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
