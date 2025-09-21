import Link from 'next/link';

export default function MovieCard({ movie }) {
  const poster = movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.jpg';

  return (
    <div className="movie-card">
      <img 
        src={poster} 
        alt={movie.Title}
        className="movie-poster"
        onError={(e) => {
          e.target.src = '/no-poster.jpg';
        }}
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">Год: {movie.Year}</p>
        <Link href={`/movie/${movie.imdbID}`} className="movie-link">
          Подробнее
        </Link>
      </div>
    </div>
  );
}