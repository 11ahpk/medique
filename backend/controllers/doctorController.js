const User = require("../models/User");
const DoctorProfile = require("../models/DoctorProfile");
const Appointment = require("../models/Appointment");

// ===================================
// GET ALL DOCTORS
// ===================================
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("-password");

    const result = await Promise.all(
      doctors.map(async (doc) => {
        const profile = await DoctorProfile.findOne({ userId: doc._id });

        return {
          _id: doc._id,
          name: doc.name,
          email: doc.email,
          phone: doc.phone,
          specialty: profile?.specialty || "",
          experience: profile?.experience || "",
          fee: profile?.fee || "",
          availabilityDays: profile?.availabilityDays || [],
          timeSlots: profile?.timeSlots || [],
          bio: profile?.bio || "",
          status: profile?.status || "active",
        };
      })
    );

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// GET DOCTOR BY ID
// ===================================
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id).select("-password");

    if (!doctor || doctor.role !== "doctor") {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    const profile = await DoctorProfile.findOne({
      userId: doctor._id,
    });

    res.json({
      success: true,
      data: {
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        phone: doctor.phone,
        specialty: profile?.specialty || "",
        experience: profile?.experience || "",
        fee: profile?.fee || "",
        availabilityDays: profile?.availabilityDays || [],
        timeSlots: profile?.timeSlots || [],
        bio: profile?.bio || "",
        status: profile?.status || "active",
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// GET MY PROFILE
// ===================================
exports.getDoctorProfile = async (req, res) => {
  try {
    const doctorId = req.user._id;

    const user = await User.findById(doctorId).select("-password");

    const profile = await DoctorProfile.findOne({
      userId: doctorId,
    });

    res.json({
      success: true,
      data: {
        user,
        profile,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// UPDATE MY PROFILE
// ===================================
exports.updateDoctorProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    const doctorId = req.user._id;

    const user = await User.findByIdAndUpdate(
      doctorId,
      {
        name: req.body.name || "",
        email: req.body.email || "",
        phone: req.body.phone || "",
      },
      { new: true }
    ).select("-password");

    const profile = await DoctorProfile.findOneAndUpdate(
      { userId: doctorId },
      {
        specialty: req.body.specialty || "",
        experience: req.body.experience || "",
        fee: req.body.fee || "",
        phone: req.body.phone || "",
        bio: req.body.bio || "",
        availabilityDays: req.body.availabilityDays || [],
        timeSlots: req.body.timeSlots || [],
      },
      { new: true, upsert: true }
    );

    res.json({
      success: true,
      message: "Profile updated successfully",
      data: { user, profile },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// UPDATE DOCTOR (ADMIN)
// ===================================
exports.updateDoctor = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findByIdAndUpdate(
      id,
      {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
      },
      { new: true }
    ).select("-password");

    const profile = await DoctorProfile.findOneAndUpdate(
      { userId: id },
      {
        specialty: req.body.specialty,
        experience: req.body.experience,
        fee: req.body.fee,
        phone: req.body.phone,
        availabilityDays: req.body.availabilityDays,
        timeSlots: req.body.timeSlots,
        bio: req.body.bio,
        status: req.body.status,
      },
      { new: true, upsert: true }
    );

    res.json({
      success: true,
      data: { user, profile },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// DELETE DOCTOR
// ===================================
exports.deleteDoctor = async (req, res) => {
  try {
    const id = req.params.id;

    await User.findByIdAndDelete(id);
    await DoctorProfile.findOneAndDelete({ userId: id });

    res.json({
      success: true,
      message: "Doctor deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// DASHBOARD
// ===================================
exports.getDoctorDashboard = async (req, res) => {
  try {
    const doctorId = req.user._id;

    const appointments = await Appointment.find({
      doctorId,
    });

    const currentPatient =
      appointments.find((a) => a.status === "in_progress") || null;

    const completed = appointments.filter((a) => a.status === "completed").length;

    const remaining = appointments.filter(
      (a) => a.status === "waiting" || a.status === "in_progress"
    ).length;

    res.json({
      success: true,
      totalAppointments: appointments.length,
      currentPatient,
      completed,
      remaining,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// QUEUE
// ===================================
exports.getDoctorQueue = async (req, res) => {
  try {
    const doctorId = req.user._id;

    const appointments = await Appointment.find({ doctorId })
      .populate("patientId", "name email")
      .sort({ queueNumber: 1 });

    res.json({
      success: true,
      currentPatient:
        appointments.find((a) => a.status === "in_progress") || null,
      waiting: appointments.filter((a) => a.status === "waiting"),
      completed: appointments.filter((a) => a.status === "completed"),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// CALL NEXT
// ===================================
exports.callNextPatient = async (req, res) => {
  try {
    const doctorId = req.user._id;

    const next = await Appointment.findOne({
      doctorId,
      status: "waiting",
    }).sort({ queueNumber: 1 });

    if (!next) {
      return res.status(404).json({
        success: false,
        message: "No waiting patients",
      });
    }

    next.status = "in_progress";
    await next.save();

    res.json({
      success: true,
      appointment: next,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// MARK DONE
// ===================================
exports.markDone = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    appointment.status = "completed";
    appointment.completedAt = new Date();

    await appointment.save();

    res.json({
      success: true,
      message: "Patient marked completed",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};