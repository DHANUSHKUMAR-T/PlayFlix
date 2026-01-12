const Movie = require("../models/Movie");

exports.addMovie = async (req, res) => {
  console.log("🎬 MOVIE BODY:", req.body); // 🔍
  const movie = await Movie.create(req.body);
  res.json(movie);
};


exports.getMovies = async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
};
