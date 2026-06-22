const Appointment = require("../models/Appointment");

// =========================
// GET DOCTOR APPOINTMENTS
// =========================
exports.getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const appointments = await Appointment.find({ doctorId })
      .populate("patientId", "name email")
      .sort({ createdAt: -1 });

    return res.json({ success: true, appointments });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// =========================
// ACCEPT APPOINTMENT
// =========================
exports.acceptAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "accepted" },
      { new: true }
    );

    return res.json({ success: true, appointment });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// =========================
// COMPLETE APPOINTMENT
// =========================
exports.completeAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );

    return res.json({ success: true, appointment });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// =========================
// CANCEL BY DOCTOR
// =========================
exports.cancelByDoctor = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );

    return res.json({ success: true, appointment });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};