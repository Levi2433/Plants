import { useState } from "react";
import { Play, Star, ChevronRight, Leaf } from "lucide-react";
import "./Hero.css";
import Images from "../assets/img2.png";
import Images2 from "../assets/kaktuz.png";
import Images3 from "../assets/aloya.png";
    /* ===== RASMLAR: yo'l yoki havola qo'yasan ===== */
    const IMAGES = {
    avatar: "https://i.pravatar.cc/120?img=47",
    plant1: Images,
    plant2: Images2,
    plant3: Images3,
};

const plants = [
  { tag: "Trendy House Plant", name: "Calathea plant", img: IMAGES.plant1 },
  { tag: "Low Light Favorite", name: "Peace Lily", img: IMAGES.plant2 },
  { tag: "Easy Care Beauty", name: "Aloe Haworthia", img: IMAGES.plant3 },
];

const hideBroken = (e) => e.currentTarget.classList.add("is-broken");

export default function Hero() {
  const [index, setIndex] = useState(0);
  const plant = plants[index];

  const next = () => setIndex((i) => (i + 1) % plants.length);

  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <h1 className="hero__title">
          Breathe <span>Natural</span>
        </h1>
        <p className="hero__text">
          Bring a piece of the forest into your home. Hand-picked, healthy
          plants that clean the air, calm the mind and make every room feel
          alive.
        </p>

        <div className="hero__buttons">
          <button className="btn-outline">Explore</button>
          <button className="hero__demo">
            <span className="hero__demo-icon">
              <Play size={16} fill="#fff" />
            </span>
            Live Demo...
          </button>
        </div>
      </div>

      <div className="hero__badge">
        <Leaf size={20} />
      </div>

      <div className="hero__review glass">
        <div className="hero__review-top">
          <img src={IMAGES.avatar} alt="Alena Patel" onError={hideBroken} />
          <div>
            <h4>Alena Patel</h4>
            <div className="hero__stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} fill="#facc15" stroke="#facc15" />
              ))}
            </div>
          </div>
        </div>
        <p>
          My living room finally feels fresh and cozy. The plant arrived
          healthy and perfectly packed.
        </p>
      </div>

      <div className="hero__card glass">
        <img
          key={plant.img}
          className="hero__card-img"
          src={plant.img}
          alt={plant.name}
          onError={hideBroken}
        />

        <div className="hero__card-info" key={plant.name}>
          <span>{plant.tag}</span>
          <div className="hero__card-row">
            <h3>{plant.name}</h3>
            <button onClick={next} aria-label="Next plant">
              <ChevronRight size={22} />
            </button>
          </div>
          <button className="btn-outline hero__buy">Buy Now</button>
        </div>

        <div className="hero__dots">
          {plants.map((_, i) => (
            <span
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}