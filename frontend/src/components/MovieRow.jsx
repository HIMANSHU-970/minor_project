function MovieRow({
  title,
  movies,
  onSelect,
  addFavorite,
  addWatchlist,
}) {
  return (
    <>
      <h2 className="row-title">{title}</h2>

      <div className="movie-row">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => onSelect(movie)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />

            <div className="overlay">
              <h4>{movie.title}</h4>

              <div className="overlay-buttons">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addFavorite(movie);
                  }}
                >
                  ❤️
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addWatchlist(movie);
                  }}
                >
                  📌
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default MovieRow;