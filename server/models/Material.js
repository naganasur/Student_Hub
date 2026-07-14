// models/Material.js
// -----------------------------------------------------------------------
// Study materials are links/resources (notes, PDFs hosted elsewhere,
// YouTube links, etc.) that an admin adds and students can browse.
//
// NOTE: To keep this beginner project simple, we store a LINK (URL) to
// the resource instead of handling real file uploads. Real file uploads
// need extra tools (like "multer" + cloud storage) which you can add
// later once you're comfortable with the basics.
// -----------------------------------------------------------------------

const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    resourceUrl: {
      type: String,
      required: [true, "A link to the resource is required"],
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Material", materialSchema);
