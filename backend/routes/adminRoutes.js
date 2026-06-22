
const express = require("express");
const router = express.Router();

const {
  getDashboard,
  getAllPatients,
  getPatientById,
  addDoctor,
  getDoctors,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/adminController");

const { protect, authorize } = require("../middleware/authMiddleware");

// =======================
// DASHBOARD
// =======================
router.get("/dashboard", protect, authorize("admin"), getDashboard);

// =======================
// PATIENTS
// =======================
router.get("/patients", protect, authorize("admin"), getAllPatients);
router.get("/patients/:id", protect, authorize("admin"), getPatientById);

// =======================
// DOCTORS
// =======================
router.post("/doctors", protect, authorize("admin"), addDoctor);
router.get("/doctors", protect, authorize("admin"), getDoctors);

// ✅ FIXED: use PUT (not PATCH)
router.put("/doctors/:id", protect, authorize("admin"), updateDoctor);

router.delete("/doctors/:id", protect, authorize("admin"), deleteDoctor);

module.exports = router;