const Appointment = require("../models/Appointment");

// =========================
// GET QUEUE STATUS (ADMIN/DOCTOR)
// =========================
exports.getQueue = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;

    const current = await Appointment.findOne({
      doctorId,
      status: "in_progress",
    }).populate("patientId", "name email");

    const waiting = await Appointment.find({
      doctorId,
      status: "waiting",
    })
      .sort({ queueNumber: 1 })
      .populate("patientId", "name email");

    const next = waiting.length > 0 ? waiting[0] : null;

    return res.json({
      success: true,
      data: {
        current: current || null,
        next,
        waiting,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// CALL NEXT PATIENT
// =========================
exports.callNextPatient = async (req, res) => {
  try {
    const io = req.app.get("io");
    const doctorId = req.params.doctorId;

    const nextPatient = await Appointment.findOne({
      doctorId,
      status: "waiting",
    })
      .sort({ queueNumber: 1 })
      .populate("patientId", "name email");

    if (!nextPatient) {
      return res.json({
        success: false,
        message: "No waiting patients",
      });
    }

    // complete previous active
    await Appointment.updateMany(
      { doctorId, status: "in_progress" },
      { status: "completed" }
    );

    // set new active
    nextPatient.status = "in_progress";
    await nextPatient.save();

    const waiting = await Appointment.find({
      doctorId,
      status: "waiting",
    }).populate("patientId", "name email");

    const current = nextPatient;
    const next = waiting[0] || null;

    const payload = { current, next, waiting };

    if (io) io.emit("queue-updated", payload);

    return res.json({
      success: true,
      data: payload,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};