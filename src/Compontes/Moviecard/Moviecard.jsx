import styles from "./Moviecard.module.css";
import { FaPlayCircle } from "react-icons/fa";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function Moviecard({ movie }) {
  const genres = movie.genres ?? [];

  return (
    <div className={styles.cardweapper}>
      {/* poster image */}
      <img
        className={styles.poster}
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt="poster image"
      />

      {/* hover card */}
      <div className={styles.hovercrd}>
        {/* img */}
        <img
          className={styles.hoverImage}
          src={`${IMAGE_BASE}${movie?.poster_path}`}
          alt="hover image"
        />
        {/* badeg */}
        <div className={styles.badge}>{movie.badge}</div>
        {/* button row */}
        <div className={styles.buttonrow}>
          <FaPlayCircle
            className={styles.circlebutton}
            color="white"
            size={40}
          />
          <BsPlusCircle
            className={styles.circlebutton}
            color="white"
            size={40}
          />
          <GoCheckCircleFill
            className={styles.circlebutton}
            color="white"
            size={40}
          />
          <IoIosArrowDropdownCircle
            className={styles.circlebuttonsall}
            color="white"
            size={40}
          />
        </div>
        {/* metadata row */}
        <div className={styles.metarow}>
          <span className={styles.tag}>{movie.matureRating}</span>
          <span className={styles.tag}>{movie.category}</span>
          <span className={styles.tag}>{movie.quality}</span>
        </div>
        {/* genres */}

        <div className={styles.genres}>
          {genres.map((genre, index) => (
            <span key={genre}>
              {genre}
              {index < genres.length - 1 && (
                <span className={styles.dot}> • </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Moviecard;
