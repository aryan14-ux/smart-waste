const mongoose = require("mongoose");

const wasteScanSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    emoji: {
      type: String,
      default: "🗑️",
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["organic", "recycl", "hazard", "general"],
    },
    subType: {
      type: String,
      default: "Unknown",
      trim: true,
    },
    confidence: {
      type: Number,
      required: [true, "Confidence score is required"],
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model("WasteScan", wasteScanSchema);
