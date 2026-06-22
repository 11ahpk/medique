const express = require("express");
const router = express.Router();

const {
  callNextPatient,
  getQueue,
} = require("../controllers/queueController");

const { protect, authorize } = require("../middleware/authMiddleware");

// GET QUEUE
router.get("/queue/:doctorId", protect, getQueue);

// CALL NEXT
router.post(
  "/queue/call-next/:doctorId",
  protect,
  authorize("doctor", "admin"),
  callNextPatient
);

module.exports = router;