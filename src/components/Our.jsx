import { useEffect, useRef } from "react";
import { ShoppingBag } from "lucide-react";
import "./Our.css";
import Images from "../assets/img3.png";
import Images2 from "../assets/img4.png";
/* ===== RASMLAR: yo'l yoki havola qo'yasan ===== */
const IMAGES = {
  small: Images,
  fresh: Images2,
};

const items = [
  {
    title: "For Small Desks & Shelves",
    text: "Compact, leafy and easy to care for. A tiny green companion that brightens your workspace and keeps the air fresh all day.",
    price: "Rs. 599/-",
    img: IMAGES.small,
  },
  {
    title: "For Fresh Decor & Corners",
    text: "A sculptural succulent in a calm mint pot. Needs very little water and adds a modern touch to any empty corner.",
    price: "Rs. 579/-",
    img: IMAGES.fresh,
  },
];

const hideBroken = (e) => e.currentTarget.classList.add("is-broken");

export default function Our() {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("our__card--visible");
        }),
      { threshold: 0.2 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="our" id="plants">
      <h2 className="our__heading">
        <span>Our Trendy plants</span>
      </h2>

      <div className="our__list">
        {items.map((item, i) => (
          <article
            key={item.title}
            ref={(el) => (refs.current[i] = el)}
            className={`our__card glass ${i % 2 ? "our__card--reverse" : ""}`}
          >
            <img
              className="our__img"
              src={item.img}
              alt={item.title}
              onError={hideBroken}
            />

            <div className="our__info">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <strong>{item.price}</strong>
              <div className="our__actions">
                <button className="btn-outline">Explore</button>
                <button className="our__cart" aria-label="Add to cart">
                  <ShoppingBag size={18} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}