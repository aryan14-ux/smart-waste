const express = require("express");
const router = express.Router();
const {
  getBins,
  createBin,
  seedBins,
  deleteBin,
} = require("../controllers/binController");

router.route("/").get(getBins).post(createBin);
router.route("/seed").post(seedBins);
router.route("/:id").delete(deleteBin);

module.exports = router;
