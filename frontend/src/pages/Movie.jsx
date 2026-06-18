import { useState, useEffect } from "react";
import "../css/Movie.css";

function Movie() {
  //const API_KEY = "15b3ca21b951093f64c3741c8f93ae4c";
  const genreMap = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  18: "Drama",
  14: "Fantasy",
  27: "Horror",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller",
};

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [activeTab, setActiveTab] = useState("trending");
  const [suggestions, setSuggestions] = useState([]);
const [selectedSuggestion, setSelectedSuggestion] = useState(false);
const [selectedMovie, setSelectedMovie] = useState(null);
const [watchProviders, setWatchProviders] = useState([]);

  useEffect(() => {
    fetchContent("trending");

    const savedFav =
      JSON.parse(localStorage.getItem("fav")) || [];
    setFavorites(savedFav);
  }, []);

  // Auto Search
  useEffect(() => {
  if (selectedSuggestion) {
    setSelectedSuggestion(false);
    return;
  }

  const delay = setTimeout(() => {
    if (search.trim()) {
      searchMovies();
    } else {
      fetchContent(activeTab);
    }
  }, 600);

  return () => clearTimeout(delay);
}, [search]);

useEffect(() => {
  if (activeTab === "favorites") {
    setMovies(favorites);
  }
}, [favorites, activeTab]);

  // Tabs Content
  const fetchContent = async (type) => {
  setActiveTab(type);
  setLoading(true);

  try {
    let url = "";

    if (type === "movies") {
  url = "http://localhost:5001/api/tmdb/movies";
} 
else if (type === "series") {
  url = "http://localhost:5001/api/tmdb/series";
} 
else {
  url = "http://localhost:5001/api/tmdb/trending";
}

    const res = await fetch(url);
    const data = await res.json();

    setMovies(data?.results || []);
  } catch (err) {
    console.log(err);
    setMovies([]);
  } finally {
    setLoading(false); // 🔥 MOST IMPORTANT FIX
  }
};

  // Search Movies + Series
  const searchMovies = async () => {
  setLoading(true);

  try {
    const res = await fetch(
  `http://localhost:5001/api/tmdb/search?q=${search}`
);

    const data = await res.json();

    const filtered =
  data?.results?.filter(
    (item) => item.id && (item.title || item.name)
  ).map((item) => ({
    ...item,
    media_type:
      item.media_type ||
      (item.first_air_date ? "tv" : "movie"),
  })) || [];

    setMovies(filtered);
    setSuggestions(filtered.slice(0, 8));
  } catch (err) {
    console.log(err);
    setMovies([]);
  } finally {
    setLoading(false); // 🔥 IMPORTANT
  }
};
  // Favorites
  const toggleFav = (movie) => {
  let updated;

  if (favorites.find((f) => f.id === movie.id)) {
    updated = favorites.filter(
      (f) => f.id !== movie.id
    );
  } else {
    updated = [...favorites, movie];
  }

  setFavorites(updated);

  localStorage.setItem(
    "fav",
    JSON.stringify(updated)
  );

  // Agar Favorites tab open hai to grid bhi update ho
  if (activeTab === "favorites") {
    setMovies(updated);
  }
};

  // Trailer
  const fetchTrailer = async (id, mediaType) => {
    try {
      const type =
        mediaType === "tv" ? "tv" : "movie";

      const res = await fetch(
        `https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${API_KEY}`
      );

      const data = await res.json();

      const trailerData = data.results?.find(
        (v) => v.type === "Trailer"
      );

      setTrailer(
        trailerData ? trailerData.key : null
      );
    } catch (err) {
      console.log(err);
    }
  };

const openMovie = async (movie) => {
  setSelectedMovie(null);
  setWatchProviders([]);
  setTrailer(null);

  try {
    const type =
      movie.media_type === "tv" ||
      movie.first_air_date ||
      activeTab === "series"
        ? "tv"
        : "movie";

    // ✅ BACKEND CALL (DETAIL)
    const detailRes = await fetch(
      `http://localhost:5001/api/tmdb/${type}/${movie.id}`
    );
    const detailData = await detailRes.json();

    // ✅ BACKEND CALL (TRAILER)
    const trailerRes = await fetch(
      `http://localhost:5001/api/tmdb/${type}/${movie.id}/videos`
    );
    const trailerData = await trailerRes.json();

    const trailerVideo = trailerData.results?.find(
      (v) => v.type === "Trailer" && v.site === "YouTube"
    );

    // ✅ BACKEND CALL (PROVIDERS)
    const providerRes = await fetch(
      `http://localhost:5001/api/tmdb/${type}/${movie.id}/watch/providers`
    );
    const providerData = await providerRes.json();

    const allCountries = providerData.results || {};
    const firstKey = Object.keys(allCountries)[0];

    let providers = [];

    if (firstKey) {
      const data = allCountries[firstKey];
      providers = [
        ...(data?.flatrate || []),
        ...(data?.rent || []),
        ...(data?.buy || []),
        ...(data?.ads || []),
      ];
    }

    setWatchProviders(
      providers.map((p) => ({
        id: p.provider_id,
        name: p.provider_name,
      }))
    );

    setSelectedMovie({
      ...detailData,
      media_type: movie.media_type,
    });

    setTrailer(trailerVideo?.key || null);

  } catch (err) {
    console.log(err);
  }
};
  return (
    <div className="movie-page">

      {/* HERO */}
      <div className="movie-hero">
        <h1>🎬 HIMKA Movies & Series</h1>
        <p>Search Movies & Web Series</p>

        <div className="search-box">

  <input
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    placeholder="Search movies or series..."
  />

  {search.trim() &&
    suggestions.length > 0 && (
      <div className="search-suggestions">

        {suggestions.map((item) => (
          <div
            key={item.id}
            className="suggestion-item"
            onClick={() => {
  setSearch(item.title || item.name);
  setSuggestions([]);
  setSelectedSuggestion(true);
}}
          >
            {item.title || item.name}
          </div>
        ))}

      </div>
    )}

</div>
      </div>

      {/* TABS */}
      <div className="tabs">

        <button
          className={
            activeTab === "trending"
              ? "tab active-tab"
              : "tab"
          }
          onClick={() => {
  setActiveTab("trending");
  fetchContent("trending");
}}
        >
          🔥 Trending
        </button>

        <button
          className={
            activeTab === "movies"
              ? "tab active-tab"
              : "tab"
          }
          onClick={() =>
            fetchContent("movies")
          }
        >
          🎬 Movies
        </button>

        <button
          className={
            activeTab === "series"
              ? "tab active-tab"
              : "tab"
          }
          onClick={() =>
            fetchContent("series")
          }
        >
          📺 Series
        </button>

        <button
  className={
    activeTab === "favorites"
      ? "tab active-tab"
      : "tab"
  }
  onClick={() => {
    setActiveTab("favorites");
    setMovies(favorites);
  }}
>
  ❤️ Favorites
</button>

      </div>

      {/* LOADING */}
      {loading && (
        <h2 className="loading">
          Loading...
        </h2>
      )}

      {/* GRID */}
      <div className="movies-grid">

        {movies?.map((movie) => (
          <div
            className="movie-card"
            key={`${movie.media_type || activeTab}-${movie.id}`}
          >

            <img
  onClick={() => openMovie(movie)}
  src={
    movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://via.placeholder.com/500x750"
  }
  alt={movie.title || movie.name}
/>

            <div className="movie-info">

              <h3>
                {movie.title ||
                  movie.name}
              </h3>

              <p>
                {movie.media_type === "tv"
                  ? "📺 Series"
                  : "🎬 Movie"}
              </p>

              <p>
                ⭐ {movie.vote_average}
              </p>

              <small>
                {movie.release_date ||
                  movie.first_air_date}
              </small>

              <button
                className="fav-btn"
                onClick={() =>
                  toggleFav(movie)
                }
              >
                {favorites.find(
                  (f) =>
                    f.id === movie.id
                )
                  ? "💔 Remove"
                  : "❤️ Favorite"}
              </button>

            </div>
          </div>
        ))}
      </div>
{/* MOVIE DETAILS MODAL */}
{selectedMovie && (
  <div
    className="modal-bg"
    onClick={() => {
      setSelectedMovie(null);
      setTrailer(null);
    }}
  >
    <div
      className="movie-modal"
      onClick={(e) => e.stopPropagation()}
    >

      <img
        src={
          selectedMovie.poster_path
            ? `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`
            : "https://via.placeholder.com/500x750"
        }
        alt={
          selectedMovie.title ||
          selectedMovie.name
        }
      />

      <h2>
        {selectedMovie.title ||
          selectedMovie.name}
      </h2>

      <p>
        {selectedMovie.overview}
      </p>

      <p>
        ⭐ {selectedMovie.vote_average}
      </p>

     <p>
  🎭 Genres:{" "}
  {selectedMovie?.genres
    ? selectedMovie.genres.map((g) => g.name).join(", ")
    : selectedMovie?.genre_ids
    ? "Loading..."
    : "N/A"}
</p>

      <p>
        📅 {
          selectedMovie.release_date ||
          selectedMovie.first_air_date
        }
      </p>

      {trailer && (
        <iframe
          width="100%"
          height="350"
          src={`https://www.youtube.com/embed/${trailer}`}
          title="Trailer"
          allowFullScreen
        />
      )}

      <h3>📺 Available On</h3>

<div className="watch-links">

  {watchProviders.length > 0 ? (
    watchProviders.map((provider) => (
      <div
  key={provider.id || provider.provider_id}
  className="provider-btn"
>
  {provider.name || provider.provider_name}
</div>
    ))
  ) : (
    <div className="no-provider">

  <p>No streaming info found.</p>

  <p className="no-provider-text">
    Available platforms information is not listed for this title.
  </p>

</div>
  )}

</div>

</div>
</div>
)}

</div>
);
}

export default Movie;