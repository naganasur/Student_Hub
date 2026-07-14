// routes/authRoutes.js
// -----------------------------------------------------------------------
// Handles: registering new students, logging in (students AND admins),
// viewing your own profile, and updating your own profile.
//
// NOTE ON ADMIN ACCOUNTS: for simplicity/security, there is no public
// "Register as Admin" button. Admin accounts are created once directly
// in the database (see README "Creating an Admin Account"). This mirrors
// real apps, where admin access is never self-service.
// -----------------------------------------------------------------------

const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Small helper: creates a signed JWT containing the user's id.
// "expiresIn: 30d" means the login session stays valid for 30 days.
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @route   POST /api/auth/register
// @desc    Register a new STUDENT account (public route, anyone can call it)
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, rollNumber, course, year } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    // Check if a user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    // Create the user. Notice we do NOT hash the password here —
    // the userSchema.pre("save") hook in User.js does that automatically.
    const user = await User.create({
      name,
      email,
      password,
      rollNumber,
      course,
      year,
      role: "student", // anyone registering through this public form becomes a student
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Login for BOTH students and admins (role comes from the database)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // We explicitly ask for the password field because the User model
    // sets "select: false" on it by default (see User.js).
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   GET /api/auth/profile
// @desc    Get the logged-in user's own profile (student OR admin)
// @access  Private (requires valid token)
router.get("/profile", protect, async (req, res) => {
  // req.user was set by the "protect" middleware after verifying the token
  res.json(req.user);
});

// @route   PUT /api/auth/profile
// @desc    Update the logged-in user's own profile fields
// @access  Private
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, rollNumber, course, year } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Only update fields that were actually sent
    if (name) user.name = name;
    if (rollNumber !== undefined) user.rollNumber = rollNumber;
    if (course !== undefined) user.course = course;
    if (year !== undefined) user.year = year;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      rollNumber: updatedUser.rollNumber,
      course: updatedUser.course,
      year: updatedUser.year,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
