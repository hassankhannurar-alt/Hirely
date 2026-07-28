import Review from "../models/review.js";
import Worker from "../models/worker.js";

export const createReview = async (req, res) => {
  try {
    const { clientId, workerId, rating, comment } = req.body;

    if (!clientId || !workerId || !rating) {
      return res.status(400).json({ message: "reveiw data missing !" });
    }
    const reveiw = await Review.create({
      clientId,
      workerId,
      rating,
      comment,
    });

    //update worker rating

    const reveiws = await Review.find({ workerId }); // gives total review of worker
    // add all review using reduce
    const total = reveiws.reduce((acc, item) => acc + item.rating, 0);
    // calculate average
    const avgRating = total / reveiws.length;

    // than we update worker
    await Worker.findByIdAndUpdate(workerId, {
      rating: avgRating,
      numReviews: reveiws.length,
    });
    return res.status(200).json({ message: " Review added", reveiw });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
