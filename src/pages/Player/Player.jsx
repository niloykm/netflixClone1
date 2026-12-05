import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { fetchMovieTrailer } from "../../lib/tmdb";
import "./Player.css";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setLoading(true);
    fetchMovieTrailer(id, controller.signal)
      .then((result) => {
        if (!active) return;
        setTrailer(result);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setTrailer(null);
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  return (
    <main className="player">
      <button
        type="button"
        className="player-back"
        aria-label="Back to home"
        onClick={() => navigate("/")}
      >
        <img src={back_arrow_icon} alt="" />
      </button>

      {loading ? (
        <div className="player-empty">
          <p>Loading trailer...</p>
        </div>
      ) : trailer?.key ? (
        <>
          <iframe
            src={`https://www.youtube.com/embed/${encodeURIComponent(trailer.key)}`}
            title={trailer.name || "Movie trailer"}
            allowFullScreen
          />
          <div className="player-info">
            <p>
              {trailer.published_at ? trailer.published_at.slice(0, 10) : ""}
            </p>
            <p>{trailer.name || "Trailer"}</p>
            <p>{trailer.type || "Video"}</p>
          </div>
        </>
      ) : (
        <div className="player-empty">
          <h1>Trailer unavailable for this title</h1>
          <p>
            No video stream was returned for this catalog item. Configure a
            TMDB access token or return to the catalog to browse other titles.
          </p>
          <button
            type="button"
            className="player-home-btn"
            onClick={() => navigate("/")}
          >
            Back to Browse
          </button>
        </div>
      )}
    </main>
  );
};

export default Player;
