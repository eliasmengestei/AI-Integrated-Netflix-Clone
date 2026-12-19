import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import style from "./Header.module.css";
import logo from '../../assets/image/logo.png';

function Header() {
  const [isSearchOpne, setIsSearchOpne] = useState(false);
  const [isprofleOpne, setIsprofileOpne] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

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

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className={`${style.header} ${isScrolled ? style.scrolled : ""}`}>
      <div className={style.container}>
        {/* log */}
        <Link to="/" aria-label="Netflix clone home">
          <img src={logo} className={style.logo} alt="Netflix logo" />
        </Link>

        {/* navigLinktion Link */}
        <nav className={style.nav}>
          <NavLink className={style.navlink} to="/">
            Home
          </NavLink>
          <NavLink className={style.navlink} to="/tv-shows">
            Tv Shows
          </NavLink>
          <NavLink className={style.navlink} to="/movies">
            Movies
          </NavLink>
          <NavLink className={style.navlink} to="/new-and-popular">
            New &amp; Popular
          </NavLink>
          <NavLink className={style.navlink} to="/my-list">
            My List
          </NavLink>
          <NavLink className={style.navlink} to="/browse-by-language">
            Browse by Languages
          </NavLink>
        </nav>
        {/* right side section */}
        <div className={style.righSection}>
          {/* seach   */}
          <form className={style.searchContainer} onSubmit={handleSearch}>
            <button
              onClick={() => setIsSearchOpne(!isSearchOpne)}
              className={style.searchButton}
              type="button"
              aria-label="Open search">
              <Search size={20} />
            </button>

            {isSearchOpne && (
              <input
                type="text"
                placeholder="movie title"
                className={style.searchInput}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus
              />
            )}
          </form>

          {/* NotificLion */}
          <div className={style.notificationContainer}>
          <button
            className={style.iconButton}
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            aria-label="Notifications">
            {/* NotificLinktion icon */}
            <Bell />
            <span className={style.noificationBadge}>7</span>
          </button>
          {isNotificationsOpen && (
            <div className={style.notificationMenu}>
              <strong>Notifications</strong>
              <span>New titles are ready to explore.</span>
            </div>
          )}
          </div>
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
                <Link className={style.profileMenuItem} to="/my-list">
                  My List
                </Link>
                <a
                  className={style.profileMenuItem}
                  href="https://help.netflix.com/"
                  target="_blank"
                  rel="noreferrer">
                  Help Centre
                </a>
                <hr className={style.profileMenuDivider} />
                <button
                  className={style.profileMenuItem}
                  onClick={() => {
                    setIsprofileOpne(false);
                    navigate("/");
                  }}>
                  Back to Home
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
export default Header;
