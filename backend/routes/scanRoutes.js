const express = require("express");
const router = express.Router();
const { scanImage } = require("../controllers/scanController");

// POST /api/scan — send base64 image (JSON) and classify
router.post("/", scanImage);

module.exports = router;
