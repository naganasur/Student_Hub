// config/db.js
// -----------------------------------------------------------------------
// This file is responsible for ONE job: connecting our backend to MongoDB.
// We use "mongoose", an external npm package (a library, not built by us)
// that makes it easier to talk to a MongoDB database using JavaScript
// objects called "Schemas" and "Models" instead of writing raw queries.
// -----------------------------------------------------------------------

const mongoose = require("mongoose"); // external package

// This function returns a Promise, so we mark it "async" and use "await"
// inside it. That lets us write asynchronous (non-blocking) code that
// still reads top-to-bottom like normal code.
const connectDB = async () => {
  try {
    // mongoose.connect() reads the connection string (URI) from our
    // environment variables (see .env file) and opens a connection.
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If the connection fails (wrong password, no internet, etc.)
    // we log the error and stop the whole server, because the app
    // cannot work without a database.
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1); // 1 means "exit with failure"
  }
};

module.exports = connectDB;
