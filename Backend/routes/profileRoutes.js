import { registerUser, loginUser } from "../controllers/profilecontroller.js";
import profile from "../models/profile.js";
import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { uploadProfileImage } from "../controllers/profileImageController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post(
  "/upload-image",
  authMiddleware,
  upload.single("image"),
  uploadProfileImage,
);

export default router;
