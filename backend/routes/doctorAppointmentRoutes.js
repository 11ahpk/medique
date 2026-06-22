const express = require("express");
const router = express.Router();

const {
  getDoctorAppointments,
  acceptAppointment,
  completeAppointment,
  cancelByDoctor,
} = require("../controllers/doctorAppointmentController");

const { protect, authorize } = require("../middleware/authMiddleware");

// =========================
// DOCTOR ONLY ROUTES
// =========================
router.get(
  "/",
  protect,
  authorize("doctor"),
  getDoctorAppointments
);

router.patch(
  "/:id/accept",
  protect,
  authorize("doctor"),
  acceptAppointment
);

router.patch(
  "/:id/complete",
  protect,
  authorize("doctor"),
  completeAppointment
);

router.patch(
  "/:id/cancel",
  protect,
  authorize("doctor"),
  cancelByDoctor
);

module.exports = router;