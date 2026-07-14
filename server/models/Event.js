// models/Event.js
// -----------------------------------------------------------------------
// College/campus events (workshops, fests, seminars) that admins create.
// Visible to everyone, including public visitors, so they can see what's
// happening without needing to log in.
// -----------------------------------------------------------------------

const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    venue: { type: String, default: "TBA" },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
