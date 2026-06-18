import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("fav")) || [];
    setFavorites(data);
  }, []);

  return (
    <div className="movie-page">
      <h1 style={{ textAlign: "center", padding: "20px" }}>
        ❤️ Watchlist
      </h1>

      <div className="movies-grid">
        {favorites.length === 0 && (
          <h3 style={{ textAlign: "center" }}>No Favorites Yet</h3>
        )}

        {favorites.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            />
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>⭐ {movie.vote_average}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;