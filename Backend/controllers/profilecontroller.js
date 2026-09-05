import Profile from "../models/profile.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { name, city, bio, phone, email, password, role, image } = req.body;

    // check required fields
    if (!name || !city || !phone || !email || !password || !role) {
      return res
        .status(400)
        .json({ message: "Missing data, please fill all fields!" });
    }

    // check existing user
    const existingUser = await Profile.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await Profile.create({
      name,
      city,
      phone,
      bio,
      email,
      password: hashedPassword,
      role,
      image,
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    const userInfo = user.toObject();
    delete userInfo.password;

    return res.status(201).json({
      message: "Profile created successfully",
      token,
      user: userInfo,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error in profile creation",
      error: error.message,
    });
  }
};

//login api
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Profile.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: " invalid email ! " });
    }
    const isCorrectPassword = await bcrypt.compare(password, user.password);
    if (!isCorrectPassword) {
      return res.status(400).json({ message: "invaild password !" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );
    const userInfo = user.toObject();
    delete userInfo.password;

    return res.status(200).json({
      message: " User logged in successfully ",
      token,
      user: userInfo,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Login error !", error: error.message });
  }
};
{
  (registerUser, loginUser);
}
