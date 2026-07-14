// models/Complaint.js
// -----------------------------------------------------------------------
// Lets a logged-in STUDENT raise a complaint/query (e.g. "Wi-Fi not
// working in hostel block B"). An ADMIN can view all complaints and
// mark them as "resolved". This demonstrates a simple status workflow,
// a very common real-world pattern (like a support ticket system).
// -----------------------------------------------------------------------

const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "resolved"],
      default: "pending",
    },
    raisedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", complaintSchema);
