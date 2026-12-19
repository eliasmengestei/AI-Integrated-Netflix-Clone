import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import style from "./Header.module.css";
import logo from '../../assets/image/logo.png';

function Header() {
  const [isSearchOpne, setIsSearchOpne] = useState(false);
  const [isprofleOpne, setIsprofileOpne] = useState(false);

  const [isScrolled, setIsSecrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSecrolled(true);
      } else {
        setIsSecrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${style.header} ${isScrolled ? style.scrolled : ""}`}>
      <div className={style.container}>
        {/* log */}
        <img src={logo} className={style.logo} alt="Netflix logo" />

        {/* navigLinktion Link */}
        <nav className={style.nav}>
          <Link className={style.navlink} href="">
            Home
          </Link>
          <Link className={style.navlink} href="">
            Tv Shows
          </Link>
          <Link className={style.navlink} href="">
            Movies
          </Link>
          <Link className={style.navlink} href="">
            New &populLinkr
          </Link>
          <Link className={style.navlink} href="">
            MY List
          </Link>
          <Link className={style.navlink} href="">
            Browse by LLinknguLinkge
          </Link>
        </nav>
        {/* right side section */}
        <div className={style.righSection}>
          {/* seach   */}
          <div className={style.searchContainer}>
            <button
              onClick={() => setIsSearchOpne(!isSearchOpne)}
              className={style.searchButton}>
              <Search size={20} />
            </button>

            {isSearchOpne && (
              <input
                type="text"
                placeholder="movie title"
                className={style.searchInput}
              />
            )}
          </div>

          {/* NotificLion */}
          <button className={style.iconButton}>
            {/* NotificLinktion icon */}
            <Bell />
            <span className={style.noificationBadge}>7</span>
          </button>
          {/* profile */}
          <div className={style.profileContainer}>
            <button
              onClick={() => setIsprofileOpne(!isprofleOpne)}
              className={style.profileButton}>
              {/* user icon */}
              <div className={style.profileAvator}>
                <User size={20} />
              </div>
              <ChevronDown size={20} />
              {/* dropdown */}
            </button>

            {isprofleOpne && (
              <div className={style.profilemenu}>
                <Link className={style.profileMenuItem}>Account</Link>
                <Link className={style.profileMenuItem}>help center</Link>
                <hr className={style.profileMenuDivider} />
                <button className={style.profileMenuItem}>sign out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
export default Header;
