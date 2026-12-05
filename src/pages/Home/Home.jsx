import { useNavigate } from "react-router-dom";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import info_icon from "../../assets/info_icon.png";
import play_icon from "../../assets/play_icon.png";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import Titlecards from "../../components/Titlecards/Titlecards";
import "./Home.css";

const Home = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleMoreInfo = () => {
    const catalog = document.getElementById("catalog");
    if (catalog) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      catalog.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div className="home">
      <Navbar onLogout={onLogout} />
      <main>
        <div className="hero">
          <img src={hero_banner} alt="Hero Banner" className="banner-img" />
          <div className="hero-caption">
            <img src={hero_title} alt="The Protector" className="caption-img" />
            <p>
              Discovering his ties to a secret ancient order, a young man living
              in modern Istanbul embarks on a quest to save the city from an
              immortal enemy
            </p>
            <div className="hero-btns">
              <button
                type="button"
                className="btn"
                onClick={() => navigate("/player/demo-featured")}
              >
                <img src={play_icon} alt="" />
                Play
              </button>
              <button
                type="button"
                className="btn dark-btn"
                onClick={handleMoreInfo}
              >
                <img src={info_icon} alt="" />
                More Info
              </button>
            </div>
            <Titlecards />
          </div>
        </div>
        <div className="more-cards" id="catalog">
          <Titlecards title="Blockbuster Movies" category="top_rated" />
          <Titlecards title="Only On Netflix" category="popular" />
          <Titlecards title="Upcoming" category="upcoming" />
          <Titlecards title="Top picks for you" category="now_playing" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
