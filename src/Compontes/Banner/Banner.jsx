import NetflixBannerLogo from "../../assets/image/logo.png";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import { useEffect, useState } from "react";
import { movieInstance } from "../../utility/Movieinstance";
import requests from "../../utility/requsturl";
import { addToMyList, isInMyList } from "../../utility/myList";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [bannerImage, setBannerImage] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchNetflixOriginals);
        const banners = request.data.results.filter(
          (movie) => movie.backdrop_path,
        );

        if (banners.length > 0) {
          const selectedBanner =
            banners[Math.floor(Math.random() * banners.length)];
          setBannerImage(selectedBanner);
          setIsSaved(isInMyList(selectedBanner.id));
        }
      } catch (error) {
        console.error("Failed to fetch the banner:", error);
      }
    }

    fetchBannerImage();
  }, []);

  const titleUrl = bannerImage.id
    ? `https://www.themoviedb.org/tv/${bannerImage.id}`
    : "https://www.themoviedb.org/";

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundImage: bannerImage.backdrop_path
          ? `linear-gradient(to right, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.18) 52%, transparent 75%), linear-gradient(to top, #111 0%, transparent 32%), url('${BANNER_BASE}${bannerImage.backdrop_path}')`
          : undefined,
      }}>
      <div className={styles.contents}>
        <img
          className={styles.logoimg}
          src={NetflixBannerLogo}
          alt="Netflix logo"
        />
        <h1 className={styles.title}>{bannerImage.name || "Bridgerton"}</h1>
        <p className={styles.description}>
          {bannerImage.overview ||
            "Shondaland's Emmy-winning series brings Julia Quinn's novels to life as eight siblings seek their perfect match amid London scandals and soirées."}
        </p>
        <div className={styles.buttoncontainer}>
          <a
            className={styles.button}
            href={titleUrl}
            target="_blank"
            rel="noreferrer">
            <Play size={24} fill="currentColor" />
            Play
          </a>

          <button
            className={styles.button}
            onClick={() => {
              if (bannerImage.id) {
                addToMyList(bannerImage);
                setIsSaved(true);
              }
            }}>
            <Info size={24} />
            {isSaved ? "Added" : "My List"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Banner;
