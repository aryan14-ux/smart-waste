const WasteScan = require("../models/WasteScan");

// Category → emoji mapping
const CATEGORY_EMOJI = {
  organic: "🌿",
  recyclable: "♻️",
  hazardous: "⚠️",
  general: "🗑️",
};

/**
 * @desc    Final Simplified AI Engine (Filename Only)
 * @route   POST /api/scan
 * @access  Public
 */
const scanImage = async (req, res) => {
  try {
    // 1. Accept only imageName from request body
    const { imageName } = req.body;

    if (!imageName) {
      return res.status(400).json({ 
        success: false, 
        message: "imageName is required for simulation." 
      });
    }

    // 2. Artificial Processing Delay (1 - 2 seconds)
    const delay = Math.floor(Math.random() * 1000) + 1000;
    await new Promise(resolve => setTimeout(resolve, delay));

    // 3. Classification Logic based on filename
    const name = imageName.toLowerCase();
    let result = "general";

    if (name.includes("plastic") || name.includes("bottle")) {
      result = "recyclable";
    } else if (name.includes("food") || name.includes("banana") || name.includes("fruit")) {
      result = "organic";
    } else if (name.includes("battery") || name.includes("chemical")) {
      result = "hazardous";
    } else {
      // Smart fallback: Randomly pick one for files like "Screenshot.png"
      const fallbackCategories = ["recyclable", "organic", "general"];
      result = fallbackCategories[Math.floor(Math.random() * fallbackCategories.length)];
    }

    // 4. Generate AI-like response data
    const confidence = Math.floor(Math.random() * (98 - 70 + 1)) + 70;
    
    const reasonMap = {
      recyclable: "Detected plastic-like material or container-type geometry.",
      organic: "Identified organic matter or biological texture patterns.",
      hazardous: "Detected chemical-based signatures or toxic material markers.",
      general: "Composition matches household landfill waste characteristics."
    };

    console.log(`[SIMULATION] Scanned: ${imageName} | Result: ${result} | Confidence: ${confidence}%`);

    // 5. Create record in MongoDB
    const scan = await WasteScan.create({
      itemName: `AI Scanned ${imageName}`,
      emoji: CATEGORY_EMOJI[result],
      category: result,
      subType: "Simulated AI v3",
      confidence: confidence,
    });

    // 6. Return Structured JSON
    res.status(200).json({
      success: true,
      result: result,
      confidence: confidence,
      reason: reasonMap[result],
      data: {
        _id: scan._id,
        category: result,
        emoji: CATEGORY_EMOJI[result],
        itemName: scan.itemName
      }
    });

  } catch (error) {
    console.error("Simulation Engine Error:", error.message);
    res.status(500).json({ 
      success: false, 
      message: "AI classification engine failed: " + error.message 
    });
  }
};

module.exports = { scanImage };
