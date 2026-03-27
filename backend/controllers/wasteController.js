const WasteScan = require("../models/WasteScan");

// @desc    Create a new waste scan record
// @route   POST /api/waste
// @access  Public
const createScan = async (req, res) => {
  try {
    const { itemName, emoji, category, subType, confidence } = req.body;

    if (!itemName || !category || confidence === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide itemName, category, and confidence",
      });
    }

    const scan = await WasteScan.create({
      itemName,
      emoji,
      category,
      subType,
      confidence,
    });

    res.status(201).json({ success: true, data: scan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all scan history
// @route   GET /api/waste
// @access  Public
const getHistory = async (req, res) => {
  try {
    const scans = await WasteScan.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: scans.length, data: scans });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a scan record
// @route   DELETE /api/waste/:id
// @access  Public
const deleteScan = async (req, res) => {
  try {
    const scan = await WasteScan.findByIdAndDelete(req.params.id);

    if (!scan) {
      return res
        .status(404)
        .json({ success: false, message: "Scan record not found" });
    }

    res.status(200).json({ success: true, message: "Record deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createScan, getHistory, deleteScan };
