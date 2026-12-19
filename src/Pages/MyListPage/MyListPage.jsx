import { useState } from "react";
import Moviecard from "../../Compontes/Moviecard/Moviecard";
import { getMyList, removeFromMyList } from "../../utility/myList";
import styles from "./MyListPage.module.css";

function MyListPage() {
  const [movies, setMovies] = useState(getMyList);

  return (
    <main className={styles.page}>
      <h1>My List</h1>
      {movies.length ? (
        <div className={styles.grid}>
          {movies.map((movie) => (
            <div key={movie.id} className={styles.item}>
              <Moviecard movie={movie} />
              <button onClick={() => setMovies(removeFromMyList(movie.id))}>
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>Your list is empty. Add a featured title from the home page.</p>
      )}
    </main>
  );
}

export default MyListPage;
