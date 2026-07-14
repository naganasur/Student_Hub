// createAdmin.js
// -----------------------------------------------------------------------
// A small ONE-TIME SCRIPT (not a route) to create the very first admin
// account directly in the database. We do this instead of a public
// "Sign up as Admin" form because letting anyone create an admin account
// from the website would be a major security hole.
//
// HOW TO RUN THIS:
//   1. Make sure your server/.env file has MONGO_URI set correctly.
//   2. In the "server" folder, run:  node createAdmin.js
//   3. It will print the login email/password to use on the website.
// -----------------------------------------------------------------------

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const ADMIN_NAME = "Admin User";
const ADMIN_EMAIL = "admin@studenthub.com";
const ADMIN_PASSWORD = "Admin@123"; // change this after first login in a real deployment!

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      console.log("An admin with this email already exists. Nothing to do.");
      process.exit(0);
    }

    // Password gets hashed automatically by the User model's pre-save hook.
    await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      role: "admin",
    });

    console.log("Admin account created successfully!");
    console.log(`   Email:    ${ADMIN_EMAIL}`);
    console.log(`   Password: ${ADMIN_PASSWORD}`);
    console.log("Log in with these on the website, then change the password.");

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

run();
