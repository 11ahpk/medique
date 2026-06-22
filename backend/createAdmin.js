const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config();

const User = require("./models/User");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    try {
      const existingAdmin = await User.findOne({
        email: "admin@medique.com"
      });

      if (existingAdmin) {
        console.log("Admin already exists");
        process.exit();
      }

      const hashedPassword = await bcrypt.hash(
        "123456",
        10
      );

      await User.create({
        name: "Admin",
        email: "admin@medique.com",
        password: hashedPassword,
        role: "admin"
      });

      console.log("Admin created successfully");
      console.log("Email: admin@medique.com");
      console.log("Password: 123456");

      process.exit();

    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  })
  .catch(console.error);