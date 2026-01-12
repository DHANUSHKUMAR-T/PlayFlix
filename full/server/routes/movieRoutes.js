const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const { addMovie, getMovies } = require("../controllers/movieController");

router.post("/", auth, admin, addMovie);
router.get("/", getMovies);

module.exports = router;
