import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "profile",
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Worker",
  },
  service: {
    type: String,
  },
  date: {
    type: Date,
  },

  status: {
    type: String,
    enum: ["pending", "accepted", "completed", "cancelled"],
    default: "pending",
  },
  price: {
    type: Number,
    required: true,
  },
});
export default mongoose.model("Booking", bookingSchema);
