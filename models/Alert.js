import mongoose from "mongoose";

const AlertSchema = new mongoose.Schema({
  title: String,
  description: String,
  imageUrl: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Alert", AlertSchema);
