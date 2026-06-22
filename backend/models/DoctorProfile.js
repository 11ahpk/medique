const mongoose = require("mongoose");

const doctorProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    specialty: {
      type: String,
      required: true
    },

    experience: {
      type: Number,
      default: 0
    },

    fee: {
      type: Number,
      required: true
    },

    phone: String,

    availabilityDays: [String],

    timeSlots: [String],

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },

    bio: String
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "DoctorProfile",
  doctorProfileSchema
);