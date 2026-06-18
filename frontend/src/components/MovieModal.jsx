function MovieModal({
  movie,
  trailer,
  close,
}) {
  if (!movie) return null;

  return (
    <div className="modal-bg" onClick={close}>
      <div
        className="movie-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
          alt={movie.title}
        />

        <h1>{movie.title}</h1>

        <p>{movie.overview}</p>

        <p>⭐ {movie.vote_average}</p>

        {trailer && (
          <a
            href={`https://www.youtube.com/watch?v=${trailer}`}
            target="_blank"
            rel="noreferrer"
          >
            <button className="trailer-btn">
              ▶ Watch Trailer
            </button>
          </a>
        )}

        <button
          className="close-btn"
          onClick={close}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default MovieModal;