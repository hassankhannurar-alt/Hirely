import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // <-- 1. CORS import kiya
import connectDB from "./config/dbconn.js";
import profileRoutes from "./routes/profileRoutes.js";
import workerRoutes from "./routes/workerRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();
const app = express();

// <-- 2. CORS ko routes aur express.json() se pehle lagayein taaki access block na ho
app.use(
  cors({
    origin: "http://localhost:5173", // Aapke frontend (Vite) ka URL
    credentials: true,
  }),
);

app.use(express.json());

const PORT = 7000;

// Routes ke lagne se pehle CORS ka check hona zaroori tha
app.use("/profile", profileRoutes);
app.use("/worker", workerRoutes);
app.use("/booking", bookingRoutes);
app.use("/review", reviewRoutes);
app.use("/notification", notificationRoutes);
app.use("/admin", adminRoutes);

try {
  await connectDB();
} catch (error) {
  console.log(error.message);
}

app.listen(PORT, console.log(` Backend is running on Port:${PORT}`));
