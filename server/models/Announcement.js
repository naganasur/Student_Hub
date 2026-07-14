// models/Announcement.js
// -----------------------------------------------------------------------
// Announcements are notices posted by an ADMIN that anyone (public,
// student, or admin) can read. Only an admin is allowed to create,
// edit, or delete them — that check happens in the route file, not here.
// -----------------------------------------------------------------------

const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
    },
    // We store WHO posted it by referencing the User's unique _id.
    // "ref: 'User'" tells Mongoose this ID belongs to the users collection,
    // which lets us later "populate" (fetch) the full admin's details if needed.
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", announcementSchema);
