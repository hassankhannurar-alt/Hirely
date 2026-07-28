import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/hirely");
    console.log(" db connected ");
  } catch (error) {
    console.error(" DB connection fails ", error.message);
  }
};
export default connectDB;
