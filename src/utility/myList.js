const STORAGE_KEY = "netflix-clone-my-list";

export function getMyList() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function isInMyList(movieId) {
  return getMyList().some((movie) => movie.id === movieId);
}

export function addToMyList(movie) {
  const movies = getMyList();
  if (!movies.some((item) => item.id === movie.id)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...movies, movie]));
  }
}

export function removeFromMyList(movieId) {
  const movies = getMyList().filter((movie) => movie.id !== movieId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  return movies;
}
