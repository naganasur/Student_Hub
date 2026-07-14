// server.js
// -----------------------------------------------------------------------
// This is the ENTRY POINT of the backend. Running "node server.js"
// starts here. Its job is to:
//   1. Load environment variables (.env)
//   2. Connect to MongoDB
//   3. Set up Express (our web server) and its middleware
//   4. Register all the route files under /api/...
//   5. Start listening for requests
// -----------------------------------------------------------------------

// dotenv reads the ".env" file and loads its values into process.env
require("dotenv").config();

const express = require("express");
const cors = require("cors"); // external package: allows the React app (different origin) to call this API
const connectDB = require("./config/db");

// Import all our route files
const authRoutes = require("./routes/authRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const materialRoutes = require("./routes/materialRoutes");
const eventRoutes = require("./routes/eventRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

// 1) Connect to the database before anything else
connectDB();

// 2) Create the Express application
const app = express();

// 3) Global middleware (runs on EVERY request, before it reaches a route)
app.use(cors()); // allow cross-origin requests from the React frontend
app.use(express.json()); // automatically parse incoming JSON request bodies into req.body

// 4) Mount each route file on its own base URL.
//    Example: authRoutes handles everything under /api/auth/...
app.use("/api/auth", authRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/materials", materialRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/complaints", complaintRoutes);

// A simple health-check route, useful to confirm the API is alive
// (handy when you deploy it and want to quickly test the live URL).
app.get("/", (req, res) => {
  res.send("Student Hub API is running...");
});

// 5) Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
