const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/medique");

async function run() {
  const email = "admin@test.com"; // change if needed
  const newPassword = "123456";

  const hashed = await bcrypt.hash(newPassword, 10);

  const user = await User.findOne({ email });

  if (!user) {
    console.log("User not found");
    process.exit();
  }

  user.password = hashed;
  await user.save();

  console.log("ADMIN RESET DONE");
  console.log("EMAIL:", email);
  console.log("PASSWORD:", newPassword);

  process.exit();
}

run();