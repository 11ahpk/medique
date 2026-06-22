const Appointment = require("../models/Appointment");

// =========================
// BOOK APPOINTMENT
// =========================
exports.bookAppointment = async (req, res) => {
  try {
    const patientId = req.user.id;

    const { doctorId, appointmentDate, timeSlot } = req.body;

    if (!doctorId || !appointmentDate || !timeSlot) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const date = new Date(appointmentDate);
    date.setHours(0, 0, 0, 0);

    const existing = await Appointment.findOne({
      doctorId,
      appointmentDate: date,
      timeSlot,
      status: { $ne: "cancelled" },
    });

    if (existing) {
      return res.status(400).json({
        message: "Slot already booked",
      });
    }

    const last = await Appointment.findOne({
      doctorId,
      appointmentDate: date,
    }).sort({ queueNumber: -1 });

    const queueNumber = last ? last.queueNumber + 1 : 1;

    const count = await Appointment.countDocuments({
      doctorId,
      appointmentDate: date,
    });

    const tokenNumber = `A-${String(count + 1).padStart(2, "0")}`;

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      appointmentDate: date,
      timeSlot,
      queueNumber,
      tokenNumber,
      status: "waiting",
    });

    return res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// CANCEL APPOINTMENT
// =========================
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (appointment.patientId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not allowed",
      });
    }

    if (appointment.status !== "waiting") {
      return res.status(400).json({
        message: "Cannot cancel this appointment",
      });
    }

    appointment.status = "cancelled";
    appointment.cancelledAt = new Date();

    await appointment.save();

    return res.json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// GET MY APPOINTMENTS
// =========================
exports.getMyAppointments = async (req, res) => {
  try {
    const patientId = req.user.id;

    const appointments = await Appointment.find({ patientId })
      .populate("doctorId", "name email")
      .sort({ createdAt: -1 });

    return res.json({
      message: "My appointments fetched successfully",
      appointments,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// GET ALL APPOINTMENTS (ADMIN FIX)
// =========================
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name email")
      .sort({ createdAt: -1 });

    return res.json({
      message: "All appointments fetched successfully",
      appointments,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};