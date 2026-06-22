const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    appointmentDate: {
      type: Date,
      required: true,
      index: true,
    },

    timeSlot: {
      type: String,
      required: true,
    },

    // OLD SYSTEM (keep for backward compatibility)
    tokenNumber: {
      type: String,
      required: true,
    },

    // NEW LIVE QUEUE SYSTEM
    queueNumber: {
      type: Number,
      default: 0,
      index: true,
    },

    status: {
      type: String,
      enum: ["waiting", "in_progress", "completed", "cancelled"],
      default: "waiting",
      index: true,
    },

    calledAt: Date,
    completedAt: Date,
    cancelledAt: Date,
  },
  { timestamps: true }
);

// SORT OPTIMIZATION FOR QUEUE
appointmentSchema.index({ doctorId: 1, queueNumber: 1, status: 1 });

module.exports = mongoose.model("Appointment", appointmentSchema);