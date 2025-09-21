import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { getMovieDetails } from '../app/api';

export default function MovieDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  const fetchMovieDetails = async () => {
    try {
      setIsLoading(true);
      const movieData = await getMovieDetails(id);
      setMovie(movieData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">Загрузка информации о фильме...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <Link href="/" className="back-button">
          ← Назад к поиску
        </Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container">
        <div className="error">Фильм не найден</div>
        <Link href="/" className="back-button">
          ← Назад к поиску
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Head>
        <title>{movie.Title} - Детали фильма</title>
        <meta name="description" content={`Информация о фильме ${movie.Title}`} />
      </Head>

      <main className="container">
        <Link href="/" className="back-button">
          ← Назад к поиску
        </Link>

        <div className="movie-detail">
          <div className="movie-detail-header">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.jpg'}
              alt={movie.Title}
              className="movie-detail-poster"
              onError={(e) => {
                e.target.src = '/no-poster.jpg';
              }}
            />
            <div className="movie-detail-info">
              <h1>{movie.Title}</h1>
              <p><strong>Год:</strong> {movie.Year}</p>
              <p><strong>Рейтинг:</strong> {movie.Rated}</p>
              <p><strong>Время:</strong> {movie.Runtime}</p>
              <p><strong>Жанр:</strong> {movie.Genre}</p>
              <p><strong>IMDb Rating:</strong> {movie.imdbRating}/10</p>
            </div>
          </div>

          <div className="movie-meta">
            <div className="meta-item">
              <div className="meta-label">Режиссер</div>
              <div className="meta-value">{movie.Director}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Актеры</div>
              <div className="meta-value">{movie.Actors}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Язык</div>
              <div className="meta-value">{movie.Language}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Страна</div>
              <div className="meta-value">{movie.Country}</div>
            </div>
          </div>

          <div className="plot">
            <h3>Сюжет</h3>
            <p>{movie.Plot}</p>
          </div>

          {movie.Ratings && movie.Ratings.length > 0 && (
            <div className="movie-meta">
              <h3>Рейтинги</h3>
              {movie.Ratings.map((rating, index) => (
                <div key={index} className="meta-item">
                  <div className="meta-label">{rating.Source}</div>
                  <div className="meta-value">{rating.Value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}