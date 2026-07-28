const db = require("../config/db");

async function createMovie(
  title,
  description,
  poster_url,
  banner_url,
  video_url,
) {
  const [result] = await db.query(
    "INSERT INTO movies (title, description, poster_url, banner_url, video_url) VALUES(?,?,?,?,?)",
  );
  [title, description, poster_url, banner_url, video_url];

  return result.insertId;
}

async function getMovies() {
  const [rows] = await db.query("SELECT * FROM movies");
  return rows;
}

module.exports = {
  createMovie,
  getMovies,
};
