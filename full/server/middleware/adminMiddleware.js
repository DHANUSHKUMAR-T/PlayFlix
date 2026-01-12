module.exports = (req, res, next) => {
  console.log("ROLE:", req.user.role); // 🔍

  if (req.user.role !== "admin") {
    console.log("❌ NOT ADMIN");
    return res.status(403).json({ message: "Admin only" });
  }
  next();
};
