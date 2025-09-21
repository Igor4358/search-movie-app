const API_KEY = '7306d440'; 
const BASE_URL = 'https://www.omdbapi.com/';

export async function searchMovies(query, page = 1) {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`
    );
    const data = await response.json();
    
    if (data.Response === 'True') {
      return {
        movies: data.Search,
        totalResults: parseInt(data.totalResults),
        currentPage: page
      };
    } else {
      throw new Error(data.Error || 'Фильмы не найдены');
    }
  } catch (error) {
    throw new Error('Ошибка при поиске фильмов: ' + error.message);
  }
}

export async function getMovieDetails(id) {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`
    );
    const data = await response.json();
    
    if (data.Response === 'True') {
      return data;
    } else {
      throw new Error(data.Error || 'Фильм не найден');
    }
  } catch (error) {
    throw new Error('Ошибка при получении информации о фильме: ' + error.message);
  }
}