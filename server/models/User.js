// models/User.js
// -----------------------------------------------------------------------
// A "Model" describes the SHAPE of a document stored in MongoDB, and
// gives us a JavaScript class-like object (User) to create/find/update
// records in the "users" collection.
//
// This project has THREE kinds of people:
//   1. Public visitor  -> not logged in at all, no User document needed.
//   2. Student          -> role = "student"
//   3. Admin             -> role = "admin"
// The "role" field below is how we tell them apart after login.
// -----------------------------------------------------------------------

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs"); // external package: hashes (scrambles) passwords

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true, // removes extra spaces at start/end
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true, // no two users can share an email
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false, // by default, don't return password when we query users
    },
    role: {
      type: String,
      enum: ["student", "admin"], // only these two values are allowed
      default: "student",
    },
    // Extra profile fields a student can fill in later
    rollNumber: { type: String, default: "" },
    course: { type: String, default: "" },
    year: { type: String, default: "" },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt fields
  }
);

// -------------------------------------------------------------------
// MONGOOSE MIDDLEWARE ("hooks"): this function runs automatically
// right BEFORE a user document is saved to the database.
// We use it to hash (scramble) the plain-text password so we NEVER
// store readable passwords in the database. This is a core security
// practice for every real-world application.
// -------------------------------------------------------------------
userSchema.pre("save", async function (next) {
  // "this" refers to the user document being saved.
  // Only hash the password if it is new or was changed —
  // otherwise we'd re-hash an already-hashed password by mistake.
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10); // random data added to strengthen the hash
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// -------------------------------------------------------------------
// INSTANCE METHOD: every user document gets access to this function.
// It compares a plain-text password (typed at login) with the hashed
// password stored in the database, and returns true/false.
// -------------------------------------------------------------------
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
