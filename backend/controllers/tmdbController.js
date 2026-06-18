const axios = require("axios");

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

// Simple RAM Cache
const cache = {};

const fetchFromTMDB = async (url) => {
  try {
    if (cache[url]) {
      console.log("CACHE HIT:", url);
      return cache[url];
    }

    const response = await axios.get(url, {
      timeout: 10000,
    });

    cache[url] = response.data;
    return response.data;
  } catch (err) {
    console.log("❌ TMDB ERROR:", err.message);
    return { results: [] };
  }
};

// Trending
exports.getTrending = async (req, res) => {
  try {
    const data = await fetchFromTMDB(
      `${TMDB_BASE}/trending/all/week?api_key=${API_KEY}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch trending",
    });
  }
};

// Movies
exports.getMovies = async (req, res) => {
  try {
    const data = await fetchFromTMDB(
      `${TMDB_BASE}/movie/popular?api_key=${API_KEY}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch movies",
    });
  }
};

// Series
exports.getSeries = async (req, res) => {
  try {
    const data = await fetchFromTMDB(
      `${TMDB_BASE}/tv/popular?api_key=${API_KEY}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch series",
    });
  }
};

// Search
exports.searchTMDB = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({
        error: "Query is required",
      });
    }

    const data = await fetchFromTMDB(
      `${TMDB_BASE}/search/multi?api_key=${API_KEY}&query=${query}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Search failed",
    });
  }
};

// Details
exports.getDetails = async (req, res) => {
  try {
    const { type, id } = req.params;

    const data = await fetchFromTMDB(
      `${TMDB_BASE}/${type}/${id}?api_key=${API_KEY}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch details",
    });
  }
};

// Videos
exports.getVideos = async (req, res) => {
  try {
    const { type, id } = req.params;

    const data = await fetchFromTMDB(
      `${TMDB_BASE}/${type}/${id}/videos?api_key=${API_KEY}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch videos",
    });
  }
};

// Watch Providers
exports.getWatchProviders = async (req, res) => {
  try {
    const { type, id } = req.params;

    const data = await fetchFromTMDB(
      `${TMDB_BASE}/${type}/${id}/watch/providers?api_key=${API_KEY}`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch providers",
    });
  }
};

// Direct Test
exports.testTMDB = async (req, res) => {
  try {
    const data = await axios.get(
      `${TMDB_BASE}/movie/popular?api_key=${API_KEY}`,
      {
        timeout: 10000,
      }
    );

    res.json(data.data);
  } catch (err) {
    res.json({
      error: err.message,
    });
  }
};