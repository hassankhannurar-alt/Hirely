import profile from "../models/profile.js";
import cloudinary from "../config/cloudinary.js";

export const uploadProfileImage = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);

    const user = await profile.findById(req.user.id);
    user.image = result.secure_url;
    await user.save();
    return res.status(200).json({
      message: " image upload successfully !",
      imageUrl: result.secure_url,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
