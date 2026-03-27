const Bin = require("../models/Bin");

// @desc    Get all bins
// @route   GET /api/bins
const getBins = async (req, res) => {
  try {
    const bins = await Bin.find();
    res.status(200).json({ success: true, count: bins.length, data: bins });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new bin
// @route   POST /api/bins
const createBin = async (req, res) => {
  try {
    const bin = await Bin.create(req.body);
    res.status(201).json({ success: true, data: bin });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Seed sample bin data (run once)
// @route   POST /api/bins/seed
const seedBins = async (req, res) => {
  try {
    const count = await Bin.countDocuments();
    if (count > 0) {
      return res.status(200).json({
        success: true,
        message: `Already seeded (${count} bins exist). Delete them first to re-seed.`,
      });
    }

    const sampleBins = [
      { name: "Central Park Recycling", wasteType: "recycl", description: "Plastics, glass, aluminum cans", lat: 28.6139, lng: 77.209, fillLevel: 45 },
      { name: "Market Road Organic Bin", wasteType: "organic", description: "Food waste, fruit peels, compostable items", lat: 28.6175, lng: 77.2125, fillLevel: 72 },
      { name: "Tech Hub E-Waste Drop", wasteType: "hazard", description: "Batteries, old electronics, cables", lat: 28.6110, lng: 77.2155, fillLevel: 30 },
      { name: "Station Road General Bin", wasteType: "general", description: "Non-recyclable waste, chip packets, tissue paper", lat: 28.6200, lng: 77.2080, fillLevel: 88 },
      { name: "University Recycling Point", wasteType: "recycl", description: "Paper, cardboard, metal tins", lat: 28.6085, lng: 77.2020, fillLevel: 55 },
      { name: "Hospital Hazardous Waste", wasteType: "hazard", description: "Medical waste, expired medicines, sharps", lat: 28.6155, lng: 77.2200, fillLevel: 18 },
      { name: "Food Court Compost Bin", wasteType: "organic", description: "Leftover food, coffee grounds, eggshells", lat: 28.6125, lng: 77.2170, fillLevel: 60 },
      { name: "Mall Mixed Waste Station", wasteType: "mixed", description: "Multiple bins — sorted at collection", lat: 28.6190, lng: 77.2145, fillLevel: 40 },
      { name: "Residential Block #7 Bin", wasteType: "general", description: "Household non-recyclable waste", lat: 28.6065, lng: 77.2100, fillLevel: 95 },
      { name: "Garden Compost Point", wasteType: "organic", description: "Yard clippings, dry leaves, plant waste", lat: 28.6210, lng: 77.2050, fillLevel: 35 },
    ];

    await Bin.insertMany(sampleBins);
    res.status(201).json({
      success: true,
      message: `Seeded ${sampleBins.length} sample bins`,
      count: sampleBins.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a bin
// @route   DELETE /api/bins/:id
const deleteBin = async (req, res) => {
  try {
    const bin = await Bin.findByIdAndDelete(req.params.id);
    if (!bin) {
      return res.status(404).json({ success: false, message: "Bin not found" });
    }
    res.status(200).json({ success: true, message: "Bin deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getBins, createBin, seedBins, deleteBin };
