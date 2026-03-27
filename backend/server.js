const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ────────────────────────────────────────────────
app.use(cors()); // Enable CORS for all origins
app.use(express.json()); // Parse JSON bodies

// ─── Routes ───────────────────────────────────────────────────
app.use("/api/waste", require("./routes/wasteRoutes"));
app.use("/api/scan", require("./routes/scanRoutes"));
app.use("/api/bins", require("./routes/binRoutes"));

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "🌿 SmartWaste API is running",
    endpoints: {
      "GET  /api/waste": "Get scan history",
      "POST /api/waste": "Store a new scan",
      "DELETE /api/waste/:id": "Delete a scan record",
      "POST /api/scan": "Upload image for AI classification",
      "GET  /api/bins": "Get all bin locations",
      "POST /api/bins/seed": "Seed sample bin data",
    },
  });
});

// ─── Start Server ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
