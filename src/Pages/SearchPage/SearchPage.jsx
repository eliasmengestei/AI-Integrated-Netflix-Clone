import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Slideshow from "../../Compontes/Slideshow/Slideshow";
import { movieInstance } from "../../utility/Movieinstance";
import requests from "../../utility/requsturl";
import styles from "../CatalogPage/CatalogPage.module.css";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() || "";
  const [result, setResult] = useState({ query: "", movies: [] });

  useEffect(() => {
    if (!query) return;

    movieInstance
      .get(requests.search(query))
      .then((response) => {
        const movies = (response.data.results || []).filter(
          (movie) => movie.poster_path,
        );
        setResult({ query, movies });
      })
      .catch(() => setResult({ query, movies: [] }));
  }, [query]);

  const isLoading = Boolean(query && result.query !== query);
  const movies = result.query === query ? result.movies : [];

  return (
    <main className={styles.page}>
      <h1>Search</h1>
      {isLoading ? (
        <p className={styles.message}>Searching...</p>
      ) : movies.length ? (
        <Slideshow title={`Results for “${query}”`} movies={movies} />
      ) : (
        <p className={styles.message}>No titles found for “{query}”.</p>
      )}
    </main>
  );
}

export default SearchPage;
