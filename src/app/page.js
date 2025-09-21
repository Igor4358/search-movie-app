'use client';

import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import { searchMovies } from '../app/api';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (query) => {
    setIsLoading(true);
    setError('');
    
    try {
      const result = await searchMovies(query);
      setMovies(result.movies);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🎬 Поиск фильмов</h1>
        <p>Найдите любой фильм в базе данных OMDB</p>
      </div>

      <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      
      {error && <div className="error">{error}</div>}
      
      <MovieList movies={movies} isLoading={isLoading} />
    </div>
  );
}