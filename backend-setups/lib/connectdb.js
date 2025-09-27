import mongoose from "mongoose";

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("✅ MongoDB Connected!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
};

export default connectdb;
