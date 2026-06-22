const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  cancelAppointment,
  getMyAppointments,
  getAllAppointments,
} = require("../controllers/appointmentController");

const { protect, authorize } = require("../middleware/authMiddleware");

// =========================
// PATIENT ROUTES
// =========================
router.post("/", protect, authorize("patient"), bookAppointment);

router.get("/my", protect, authorize("patient"), getMyAppointments);

router.patch("/:id/cancel", protect, authorize("patient"), cancelAppointment);

// =========================
// ADMIN ROUTE (IMPORTANT FIX)
// =========================
router.get(
  "/",
  protect,
  authorize("admin"),
  getAllAppointments
);

module.exports = router;