import { useEffect, useState } from "react";
import styles from "./Displayrow.module.css";
import Slideshow from "../Slideshow/Slideshow";
import { movieInstance } from "../../utility/Movieinstance";
import requests from "../../utility/requsturl";

function DisplayRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixoriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [
          trendingRes,
          netflixRes,
          topRatedRes,
          actionRes,
          comedyRes,
          horrorRes,
          romanceRes,
          documentariesRes,
        ] = await Promise.all([
          movieInstance.get(requests.fetchTrending),
          movieInstance.get(requests.fetchNetflixOriginals),
          movieInstance.get(requests.fetchTopRatedMovies),
          movieInstance.get(requests.fetchActionMovies),
          movieInstance.get(requests.fetchComedyMovies),
          movieInstance.get(requests.fetchHorrorMovies),
          movieInstance.get(requests.fetchRomanceMovies),
          movieInstance.get(requests.fetchDocumentaries),
        ]);

        setMovies({
          trending: trendingRes.data.results,
          netflixoriginals: netflixRes.data.results,
          topRated: topRatedRes.data.results,
          action: actionRes.data.results,
          comedy: comedyRes.data.results,
          horror: horrorRes.data.results,
          romance: romanceRes.data.results,
          documentaries: documentariesRes.data.results,
        });
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className={styles.mainwrapper}>
      <Slideshow title="Netflix trending" movies={movies.trending} />
      <Slideshow title="Popular on Netflix" movies={movies.netflixoriginals} />
      <Slideshow title="Action" movies={movies.action} />
      <Slideshow title="Top reated" movies={movies.topRated} />
    </div>
  );
}

export default DisplayRow;
