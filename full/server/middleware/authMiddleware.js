const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  console.log("AUTH HEADER:", req.headers.authorization); // 🔍

  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    console.log("❌ NO TOKEN");
    return res.status(401).json({ message: "No token" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ USER:", req.user);
    next();
  } catch (err) {
    console.log("❌ TOKEN INVALID");
    return res.status(401).json({ message: "Invalid token" });
  }
};
