import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import cards_data from "../../assets/cards/Cards_data";
import { fetchMoviesByCategory } from "../../lib/tmdb";
import "./Titlecards.css";

const CATEGORY_OFFSETS = {
  now_playing: 0,
  top_rated: 3,
  popular: 6,
  upcoming: 9,
};

function buildFallbackCards(category) {
  const offset = CATEGORY_OFFSETS[category] ?? 0;
  const total = cards_data.length;
  return cards_data.map((_, index) => {
    const item = cards_data[(index + offset) % total];
    return {
      id: `demo-${category || "popular"}-${index}`,
      title: item.name,
      image: item.image,
    };
  });
}

const Titlecards = ({ title, category }) => {
  const fallbackCards = useMemo(() => buildFallbackCards(category), [category]);
  const [cards, setCards] = useState(fallbackCards);
  const cardsRef = useRef(null);

  useEffect(() => {
    setCards(fallbackCards);
  }, [fallbackCards]);

  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return undefined;

    const handleWheel = (e) => {
      if (!cardsRef.current) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        cardsRef.current.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetchMoviesByCategory(category, controller.signal)
      .then((results) => {
        if (!active || !results) return;
        const mapped = results.map((card) => ({
          id: card.id,
          title: card.original_title || card.title || "Untitled",
          image: `https://image.tmdb.org/t/p/w500${card.backdrop_path}`,
        }));
        if (mapped.length > 0) {
          setCards(mapped);
        }
      })
      .catch(() => {
        // Fallback local catalog remains active
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [category]);

  return (
    <section className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {cards.map((card) => (
          <Link to={`/player/${card.id}`} className="card" key={card.id}>
            <img src={card.image} alt={card.title} decoding="async" />
            <p>{card.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Titlecards;
