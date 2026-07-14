// routes/announcementRoutes.js
// -----------------------------------------------------------------------
// GET  /api/announcements       -> PUBLIC   (anyone can view, no login)
// POST /api/announcements       -> ADMIN ONLY
// PUT  /api/announcements/:id   -> ADMIN ONLY
// DELETE /api/announcements/:id -> ADMIN ONLY
//
// This file is a good example of how the SAME resource (announcements)
// can have different access levels per HTTP method, just by attaching
// (or not attaching) the "protect"/"adminOnly" middleware to each route.
// -----------------------------------------------------------------------

const express = require("express");
const Announcement = require("../models/Announcement");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/announcements
// @desc    Get all announcements, newest first. PUBLIC — no auth needed.
router.get("/", async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .sort({ createdAt: -1 }) // -1 = descending (newest first)
      .populate("postedBy", "name"); // replace the ID with the admin's name

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   POST /api/announcements
// @desc    Create a new announcement. ADMIN ONLY.
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, message } = req.body;
    if (!title || !message) {
      return res.status(400).json({ message: "Title and message are required" });
    }

    const announcement = await Announcement.create({
      title,
      message,
      postedBy: req.user._id, // taken from the logged-in admin's token, not the request body
    });

    res.status(201).json(announcement);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   PUT /api/announcements/:id
// @desc    Edit an announcement. ADMIN ONLY.
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    announcement.title = req.body.title ?? announcement.title;
    announcement.message = req.body.message ?? announcement.message;

    const updated = await announcement.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   DELETE /api/announcements/:id
// @desc    Delete an announcement. ADMIN ONLY.
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    await announcement.deleteOne();
    res.json({ message: "Announcement deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
