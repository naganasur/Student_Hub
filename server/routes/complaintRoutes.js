// routes/complaintRoutes.js
// -----------------------------------------------------------------------
// POST /api/complaints          -> STUDENT (raise a new complaint)
// GET  /api/complaints/mine     -> STUDENT (see only MY OWN complaints)
// GET  /api/complaints          -> ADMIN ONLY (see EVERYONE's complaints)
// PUT  /api/complaints/:id      -> ADMIN ONLY (mark as resolved)
//
// This route file demonstrates "ownership" — a student can only ever
// see their own complaints (we filter by req.user._id), while an admin
// can see and manage everybody's.
// -----------------------------------------------------------------------

const express = require("express");
const Complaint = require("../models/Complaint");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/complaints
// @desc    Raise a new complaint. Any logged-in STUDENT.
router.post("/", protect, async (req, res) => {
  try {
    const { subject, description } = req.body;
    if (!subject || !description) {
      return res.status(400).json({ message: "Subject and description are required" });
    }

    const complaint = await Complaint.create({
      subject,
      description,
      raisedBy: req.user._id,
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   GET /api/complaints/mine
// @desc    Get only the complaints raised by the currently logged-in user.
router.get("/mine", protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({ raisedBy: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   GET /api/complaints
// @desc    Get ALL complaints from ALL students. ADMIN ONLY.
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .populate("raisedBy", "name email rollNumber");
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   PUT /api/complaints/:id
// @desc    Mark a complaint as resolved. ADMIN ONLY.
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    complaint.status = "resolved";
    const updated = await complaint.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
