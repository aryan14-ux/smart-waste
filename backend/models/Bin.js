const mongoose = require("mongoose");

const binSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Bin name is required"],
      trim: true,
    },
    wasteType: {
      type: String,
      required: [true, "Waste type is required"],
      enum: ["organic", "recycl", "hazard", "general", "mixed"],
    },
    description: {
      type: String,
      default: "",
    },
    lat: {
      type: Number,
      required: [true, "Latitude is required"],
    },
    lng: {
      type: Number,
      required: [true, "Longitude is required"],
    },
    fillLevel: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bin", binSchema);
