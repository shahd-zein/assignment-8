import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  message: String,
  bookId: mongoose.Types.ObjectId,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Log", logSchema);
