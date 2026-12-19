import { useEffect, useState } from "react";
import Slideshow from "../../Compontes/Slideshow/Slideshow";
import { movieInstance } from "../../utility/Movieinstance";
import requests from "../../utility/requsturl";
import styles from "./CatalogPage.module.css";

const pageContent = {
  tvShows: {
    title: "TV Shows",
    rows: [
      ["Netflix Originals", requests.fetchNetflixOriginals],
      ["Trending Now", requests.fetchTrending],
    ],
  },
  movies: {
    title: "Movies",
    rows: [
      ["Top Rated", requests.fetchTopRatedMovies],
      ["Action", requests.fetchActionMovies],
      ["Comedy", requests.fetchComedyMovies],
      ["Horror", requests.fetchHorrorMovies],
      ["Romance", requests.fetchRomanceMovies],
    ],
  },
  newAndPopular: {
    title: "New & Popular",
    rows: [
      ["Trending This Week", requests.fetchTrending],
      ["Popular on Netflix", requests.fetchNetflixOriginals],
      ["Top Rated Movies", requests.fetchTopRatedMovies],
    ],
  },
  languages: {
    title: "Browse by Languages",
    rows: [
      ["International Favorites", requests.fetchTrending],
      ["Documentaries", requests.fetchDocumentaries],
      ["Romance", requests.fetchRomanceMovies],
    ],
  },
};

function CatalogPage({ page }) {
  const content = pageContent[page];
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all(
      content.rows.map(async ([title, url]) => {
        const response = await movieInstance.get(url);
        return { title, movies: response.data.results || [] };
      }),
    )
      .then(setRows)
      .catch(() => setError("Movies could not be loaded. Please try again."));
  }, [content]);

  return (
    <main className={styles.page}>
      <h1>{content.title}</h1>
      {error && <p className={styles.message}>{error}</p>}
      {!error && rows.length === 0 && (
        <p className={styles.message}>Loading movies...</p>
      )}
      {rows.map((row) => (
        <Slideshow key={row.title} title={row.title} movies={row.movies} />
      ))}
    </main>
  );
}

export default CatalogPage;
