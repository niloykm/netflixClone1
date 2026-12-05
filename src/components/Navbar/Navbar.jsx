import { useEffect, useRef } from "react";
import bell_icon from "../../assets/bell_icon.svg";
import caret_icon from "../../assets/caret_icon.svg";
import logo from "../../assets/logo.png";
import profile_img from "../../assets/profile_img.png";
import search_icon from "../../assets/search_icon.svg";
import { logout } from "../../firebase";
import "./Navbar.css";

const Navbar = ({ onLogout }) => {
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY >= 80) {
        navRef.current.classList.add("nav-dark");
      } else {
        navRef.current.classList.remove("nav-dark");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSignOut = () => {
    if (onLogout) {
      onLogout();
    } else {
      logout();
    }
  };

  return (
    <nav className="navbar" ref={navRef} aria-label="Primary navigation">
      <div className="navbar-left">
        <img src={logo} alt="Nflix" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New &amp; Popular</li>
          <li>My List</li>
          <li>Browse by language</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="Search" className="icons" />
        <p className="navbar-kids">Children</p>
        <img src={bell_icon} alt="Notifications" className="icons" />
        <div className="navbar-profile" tabIndex={0}>
          <img src={profile_img} alt="User profile" className="profile" />
          <img src={caret_icon} alt="" className="caret" />
          <div className="dropdown">
            <button
              type="button"
              className="dropdown-btn"
              onClick={handleSignOut}
            >
              Sign Out of Nflix
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
