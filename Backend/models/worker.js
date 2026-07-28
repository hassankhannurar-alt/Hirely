import mongoose from "mongoose";

const workerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "profile",
  },
  category: [String],
  location: {
    type: String,
    required: true,
  },
  pricing: [Number],
  rating: {
    type: Number,
    default: 0,
  },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  skills: {
    type: String,
    required: true,
  },
  city: {
    type: String,
  },
});

export default mongoose.model("Worker", workerSchema);
