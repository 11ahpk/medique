const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/medique");

async function createAdmin() {
  const email = "admin@test.com";
  const password = "123456";

  const existing = await User.findOne({ email });

  if (existing) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await User.create({
    name: "Admin",
    email,
    password: hashedPassword,
    role: "admin",
  });

  console.log("ADMIN CREATED SUCCESSFULLY");
  console.log("Email:", email);
  console.log("Password:", password);

  process.exit();
}

createAdmin();