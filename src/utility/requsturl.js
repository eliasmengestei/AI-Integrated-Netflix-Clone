const requests = {
  fetchTrending: "tmdb?endpoint=trending",
  fetchNetflixOriginals: "tmdb?endpoint=netflixOriginals",
  fetchTopRatedMovies: "tmdb?endpoint=topRated",
  fetchActionMovies: "tmdb?endpoint=action",
  fetchComedyMovies: "tmdb?endpoint=comedy",
  fetchHorrorMovies: "tmdb?endpoint=horror",
  fetchRomanceMovies: "tmdb?endpoint=romance",
  fetchDocumentaries: "tmdb?endpoint=documentaries",
  search: (query) => `tmdb?endpoint=search&query=${encodeURIComponent(query)}`,
};
export default requests;
