// routes/eventRoutes.js
// -----------------------------------------------------------------------
// GET  /api/events       -> PUBLIC (anyone, no login — good for a public
//                            "Upcoming Events" page to showcase the college)
// POST /api/events       -> ADMIN ONLY
// DELETE /api/events/:id -> ADMIN ONLY
// -----------------------------------------------------------------------

const express = require("express");
const Event = require("../models/Event");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/events
// @desc    List all events, soonest first. PUBLIC.
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 }); // 1 = ascending (soonest first)
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   POST /api/events
// @desc    Create an event. ADMIN ONLY.
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, description, date, venue } = req.body;
    if (!title || !description || !date) {
      return res
        .status(400)
        .json({ message: "Title, description and date are required" });
    }

    const event = await Event.create({
      title,
      description,
      date,
      venue,
      createdBy: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete an event. ADMIN ONLY.
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    await event.deleteOne();
    res.json({ message: "Event deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
