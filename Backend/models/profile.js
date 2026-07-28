import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  bio: { type: String },
  phone: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function (v) {
        // Yeh regex check karega ke number sirf digits (aur optional +) par mushtamil ho
        return /^\+?[0-9]{10,15}$/.test(v);
      },
      message: (props) => `${props.value} valid phone number nahi hai!`,
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["client", "worker", "admin"],
    default: "client",
  },
  image: {
    type: String,
    default: "",
  },
});
export default mongoose.model("Profile", profileSchema);
