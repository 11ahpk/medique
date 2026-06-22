const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

console.log("Auth routes loaded");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/me", protect, authController.getMe);

// ✅ UPDATE PROFILE
router.put("/update-me", protect, authController.updateMe);

// ✅ CHANGE PASSWORD (FIXED)
router.post("/change-password", protect, authController.changePassword);

module.exports = router;