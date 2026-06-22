const express = require("express");
const router = express.Router();

const {
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,

  // Doctor Queue APIs
  getDoctorDashboard,
  getDoctorQueue,
  callNextPatient,
  markDone,

  getDoctorProfile,
  updateDoctorProfile,
} = require("../controllers/doctorController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// =========================
// DOCTOR PROFILE
// =========================

router.get(
  "/profile",
  protect,
  authorize("doctor"),
  getDoctorProfile
);

router.put(
  "/profile",
  protect,
  authorize("doctor"),
  updateDoctorProfile
);

// =========================
// PUBLIC ROUTES
// =========================

// GET ALL DOCTORS
router.get("/", getDoctors);

// GET SINGLE DOCTOR
router.get("/:id", getDoctorById);

// =========================
// DOCTOR ROUTES
// =========================

// Dashboard
router.get(
  "/dashboard/me",
  protect,
  authorize("doctor"),
  getDoctorDashboard
);

// Queue
router.get(
  "/queue/me",
  protect,
  authorize("doctor"),
  getDoctorQueue
);

// Call Next Patient
router.patch(
  "/queue/call-next",
  protect,
  authorize("doctor"),
  callNextPatient
);

// Mark Done
router.patch(
  "/appointments/:id/done",
  protect,
  authorize("doctor"),
  markDone
);

// =========================
// ADMIN ROUTES
// =========================

// UPDATE DOCTOR
router.put("/:id", updateDoctor);

// DELETE DOCTOR
router.delete("/:id", deleteDoctor);

module.exports = router;