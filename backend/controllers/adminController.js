const User = require("../models/User");
const DoctorProfile = require("../models/DoctorProfile");
const Appointment = require("../models/Appointment");
const bcrypt = require("bcryptjs");

// =======================
// DASHBOARD
// =======================
exports.getDashboard = async (req, res) => {
  try {
    const totalPatients = await User.countDocuments({ role: "patient" });
    const totalDoctors = await User.countDocuments({ role: "doctor" });
    const totalAdmins = await User.countDocuments({ role: "admin" });

    const totalAppointments = await Appointment.countDocuments();
    const completedAppointments = await Appointment.countDocuments({
      status: "completed",
    });
    const pendingAppointments = await Appointment.countDocuments({
      status: "waiting",
    });
    const cancelledAppointments = await Appointment.countDocuments({
      status: "cancelled",
    });

    const recentAppointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.json({
      success: true,
      data: {
        stats: {
          totalPatients,
          totalDoctors,
          totalAdmins,
          totalAppointments,
          completedAppointments,
          pendingAppointments,
          cancelledAppointments,
        },
        recentAppointments,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// PATIENTS
// =======================
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({
      role: "patient",
    }).select("-password");

    return res.json({
      success: true,
      data: patients,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.getPatientById = async (req, res) => {
  try {
    const patient = await User.findById(
      req.params.id
    ).select("-password");

    const appointments = await Appointment.find({
      patientId: req.params.id,
    }).populate("doctorId", "name email");

    return res.json({
      success: true,
      data: {
        patient,
        appointments,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// ADD DOCTOR
// =======================
exports.addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      specialty,
      experience,
      fee,
      phone,
      availabilityDays,
      timeSlots,
      bio,
    } = req.body;

    const existingDoctor = await User.findOne({
      email,
    });

    if (existingDoctor) {
      return res.status(400).json({
        message: "Doctor already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const doctor = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "doctor",
    });

    await DoctorProfile.create({
      userId: doctor._id,
      specialty,
      experience,
      fee,
      phone,
      availabilityDays,
      timeSlots,
      bio,
      status: "active",
    });

    return res.status(201).json({
      success: true,
      message: "Doctor created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// GET DOCTORS
// =======================
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({
      role: "doctor",
    }).select("-password");

    const result = await Promise.all(
      doctors.map(async (doc) => {
        const profile = await DoctorProfile.findOne({
          userId: doc._id,
        });

        return {
          user: doc,
          profile: profile || {},
        };
      })
    );

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// UPDATE DOCTOR
// =======================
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
      {
        new: true,
      }
    ).select("-password");

    const profile =
      await DoctorProfile.findOneAndUpdate(
        { userId: id },
        {
          specialty: req.body.specialty,
          experience: req.body.experience,
          fee: req.body.fee,
          phone: req.body.phone,
          availabilityDays:
            req.body.availabilityDays,
          timeSlots: req.body.timeSlots,
          bio: req.body.bio,
          status: req.body.status,
        },
        {
          new: true,
          upsert: true,
        }
      );

    return res.json({
      success: true,
      data: {
        user,
        profile,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// DELETE DOCTOR
// =======================
exports.deleteDoctor = async (req, res) => {
  try {
    const id = req.params.id;

    await User.findByIdAndDelete(id);

    await DoctorProfile.findOneAndDelete({
      userId: id,
    });

    return res.json({
      success: true,
      message: "Doctor deleted",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};