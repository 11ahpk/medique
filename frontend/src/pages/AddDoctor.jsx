import { useState } from "react";
import API from "../api/axios";

export default function AddDoctor() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    specialty: "",
    experience: "",
    fee: "",
    bio: "",
    availabilityDays: [],
    timeSlots: [],
  });

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDayChange = (day) => {
    const exists = formData.availabilityDays.includes(day);

    if (exists) {
      setFormData({
        ...formData,
        availabilityDays: formData.availabilityDays.filter(
          (d) => d !== day
        ),
      });
    } else {
      setFormData({
        ...formData,
        availabilityDays: [...formData.availabilityDays, day],
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/admin/doctors", formData);

      alert("Doctor added successfully");

      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        specialty: "",
        experience: "",
        fee: "",
        bio: "",
        availabilityDays: [],
        timeSlots: [],
      });
    } catch (err) {
      console.log(err);
      alert(
        err?.response?.data?.message ||
          "Error adding doctor"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* HEADER */}
      <div className="bg-white border-b px-8 py-5">
        <h1 className="text-2xl font-bold text-gray-800">
          Doctors / Add Doctor
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Create and register a new doctor in the system
        </p>
      </div>

      {/* CONTENT */}
      <div className="p-8 flex justify-center">
        <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl border overflow-hidden">
          {/* CARD HEADER */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5">
            <h2 className="text-white text-xl font-semibold">
              Add Doctor Details
            </h2>

            <p className="text-blue-100 text-sm mt-1">
              Fill all required fields carefully
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* LEFT */}
            <div className="space-y-5">
              <div>
                <label className="text-sm text-gray-600">
                  Doctor Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="Dr. John Doe"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="doctor@email.com"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Phone
                </label>

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="03001234567"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Specialty
                </label>

                <input
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="Cardiology"
                />
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-5">
              <div>
                <label className="text-sm text-gray-600">
                  Experience (Years)
                </label>

                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="5"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Consultation Fee
                </label>

                <input
                  type="number"
                  name="fee"
                  value={formData.fee}
                  onChange={handleChange}
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="1500"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Time Slots
                </label>

                <input
                  type="text"
                  className="w-full mt-2 px-4 py-3 rounded-lg border"
                  placeholder="09:00 AM,10:00 AM,11:00 AM"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      timeSlots: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Availability Days
                </label>

                <div className="grid grid-cols-2 gap-2 mt-3">
                  {days.map((day) => (
                    <label
                      key={day}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={formData.availabilityDays.includes(
                          day
                        )}
                        onChange={() =>
                          handleDayChange(day)
                        }
                      />

                      {day}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* BIO */}
            <div className="md:col-span-2">
              <label className="text-sm text-gray-600">
                Doctor Bio
              </label>

              <textarea
                rows="4"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-lg border"
                placeholder="Experienced cardiologist with 10+ years of practice..."
              />
            </div>

            {/* BUTTON */}
            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                + Create Doctor
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}