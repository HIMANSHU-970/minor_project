const express = require("express");
const router = express.Router();

const {
  getTrending,
  getMovies,
  getSeries,
  searchTMDB,
  getDetails,
  getVideos,
  getWatchProviders,
  testTMDB,
} = require("../controllers/tmdbController");

router.get("/trending", getTrending);
router.get("/movies", getMovies);
router.get("/series", getSeries);
router.get("/search", searchTMDB);

router.get("/:type/:id", getDetails);
router.get("/:type/:id/videos", getVideos);
router.get("/:type/:id/watch/providers", getWatchProviders);

router.get("/test-direct", testTMDB);

module.exports = router;