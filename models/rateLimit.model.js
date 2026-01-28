import mongoose from "mongoose";

const rateLimitSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ["USER", "IP"],
      required: true
    },
    count: {
      type: Number,
      default: 1
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 60 
    }
  }
);

rateLimitSchema.index({ key: 1, type: 1 }, { unique: true });

export default mongoose.model("RateLimit", rateLimitSchema);
