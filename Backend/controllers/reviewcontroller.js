import Review from "../models/review.js";
import Worker from "../models/worker.js";

export const createReview = async (req, res) => {
  try {
    const { clientId, workerId, rating, comment } = req.body;

    if (!clientId || !workerId || !rating) {
      return res.status(400).json({ message: "Review data missing!" });
    }

    const review = await Review.create({
      clientId,
      workerId,
      rating,
      comment,
    });

    // Get all reviews of this worker
    const reviews = await Review.find({ workerId });

    // Calculate total rating
    const total = reviews.reduce((acc, item) => acc + item.rating, 0);

    // Calculate average rating
    const avgRating = total / reviews.length;

    // Find worker
    const worker = await Worker.findById(workerId);

    if (!worker) {
      return res.status(404).json({ message: "Worker not found!" });
    }

    // Update rating and review count
    worker.rating = avgRating;
    worker.numReviews = reviews.length;

    // Featured Worker Logic
    if (worker.rating >= 4.8 && worker.numReviews >= 5 && worker.availability) {
      worker.featured = true;
    } else {
      worker.featured = false;
    }

    // Save worker
    await worker.save();

    return res.status(200).json({
      message: "Review added successfully.",
      review,
      worker,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const getReviewsByWorker = async (req, res) => {
  try {
    const { workerId } = req.params;

    // workerId se saare reviews find karein
    const reviews = await Review.find({ workerId })
      .populate("clientId", "name profileImage") // Client ka name aur pic lene ke liye
      .sort({ createdAt: -1 });

    // Response key name "reviews" (spelling correct)
    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews, // Isme rating, comment, createdAt sab aayega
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
      .populate("clientId", "name")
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

    // Shape the response as required
    const shaped = reviews.map((review) => ({
      _id: review._id,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
      client: {
        name: review.clientId?.name || "Anonymous",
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
