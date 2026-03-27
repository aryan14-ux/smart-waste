const express = require("express");
const router = express.Router();
const {
  createScan,
  getHistory,
  deleteScan,
} = require("../controllers/wasteController");

router.route("/").get(getHistory).post(createScan);
router.route("/:id").delete(deleteScan);

module.exports = router;
