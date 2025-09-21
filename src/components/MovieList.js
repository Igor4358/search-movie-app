import MovieCard from './MovieCard';

export default function MovieList({ movies, isLoading }) {
  if (isLoading) {
    return <div className="loading">Загрузка...</div>;
  }

  if (!movies || movies.length === 0) {
    return <div className="error">Фильмы не найдены. Попробуйте другой запрос.</div>;
  }

  // Удаляем дубликаты по imdbID
  const uniqueMovies = movies.filter((movie, index, self) =>
    index === self.findIndex(m => m.imdbID === movie.imdbID)
  );

  return (
    <div className="movies-grid">
      {uniqueMovies.map((movie, index) => (
        <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} />
      ))}
    </div>
  );
}