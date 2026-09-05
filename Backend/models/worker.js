import mongoose from "mongoose";

const workerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Profile",
    required: true,
    unique: true,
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
  profession: {
    type: String,
  },
  experience: {
    type: String,
  },
  description: {
    type: String,
  },
  profileImage: {
    type: String,
  },
  serviceCharges: {
    type: Number,
  },
  availability: {
    type: Boolean,
    default: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model("Worker", workerSchema);
