const db = require("../config/db");
const Movie = require("../models/movies");

async function getMovieDetails(req, res) {
  try {
    const getAllMovies = await Movie.getMovies();
    res.json(getAllMovies);
  } catch (error) {
    res.status(500).json({ message: "api call but internal error " });
  }
}

module.exports = {
  getMovieDetails,
};
