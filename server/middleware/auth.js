// middleware/auth.js
// -----------------------------------------------------------------------
// "Middleware" is a function that runs BETWEEN the incoming request and
// the final route handler. We use it here to check:
//   1) protect      -> Is the person logged in at all? (valid JWT token)
//   2) adminOnly    -> If logged in, are they specifically an "admin"?
//
// This is how we implement the three roles:
//   - Public routes  -> no middleware used at all.
//   - Student routes -> use only "protect".
//   - Admin routes   -> use "protect" AND "adminOnly" together.
// -----------------------------------------------------------------------

const jwt = require("jsonwebtoken"); // external package: creates/verifies tokens
const User = require("../models/User");

// protect: verifies the JWT sent by the browser and attaches the
// logged-in user's info to req.user so later code knows who is asking.
const protect = async (req, res, next) => {
  let token;

  // The frontend sends the token like this:
  // Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      token = authHeader.split(" ")[1]; // grab the part after "Bearer "

      // jwt.verify checks the token's signature using our secret key.
      // If someone tampered with the token, this throws an error.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // decoded.id was stored inside the token when it was created at login.
      // We look the user up again so we always have their latest info
      // (e.g. if their role changed), and we exclude the password field.
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User no longer exists" });
      }

      next(); // move on to the actual route handler
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, invalid token" });
    }
  } else {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

// adminOnly: must be used AFTER "protect" so req.user already exists.
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
};

module.exports = { protect, adminOnly };
