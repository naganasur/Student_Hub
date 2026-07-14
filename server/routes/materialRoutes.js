// routes/materialRoutes.js
// -----------------------------------------------------------------------
// GET  /api/materials       -> STUDENT + ADMIN (must be logged in)
// POST /api/materials       -> ADMIN ONLY
// DELETE /api/materials/:id -> ADMIN ONLY
//
// Unlike announcements, we require login (protect) even to VIEW study
// materials — this shows how to build a route that is restricted to
// "any logged-in user" rather than fully public or fully admin-only.
// -----------------------------------------------------------------------

const express = require("express");
const Material = require("../models/Material");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/materials
// @desc    List all study materials. Any LOGGED-IN user (student or admin).
router.get("/", protect, async (req, res) => {
  try {
    const materials = await Material.find().sort({ createdAt: -1 });
    res.json(materials);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   POST /api/materials
// @desc    Add a new study material. ADMIN ONLY.
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, subject, description, resourceUrl } = req.body;
    if (!title || !subject || !resourceUrl) {
      return res
        .status(400)
        .json({ message: "Title, subject and resourceUrl are required" });
    }

    const material = await Material.create({
      title,
      subject,
      description,
      resourceUrl,
      uploadedBy: req.user._id,
    });

    res.status(201).json(material);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// @route   DELETE /api/materials/:id
// @desc    Remove a study material. ADMIN ONLY.
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) return res.status(404).json({ message: "Material not found" });

    await material.deleteOne();
    res.json({ message: "Material deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
