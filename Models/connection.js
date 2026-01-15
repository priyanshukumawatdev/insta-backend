import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const url = process.env.MONGODB_URI;
mongoose.connect(url)
  .then(() => console.log("Successfully connected to mongodb database..."))
  .catch(err => console.error("MongoDB connection error:", err));
