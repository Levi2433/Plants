import { useEffect, useRef } from "react";
import { ShoppingBag } from "lucide-react";
import "./Selling.css";
import Img from "../assets/img2.png"
import Img2 from "../assets/img3.png"
import Img3 from "../assets/img4.png"
import Img4 from "../assets/kaktuz.png"
import Img5 from "../assets/kaktuz2.png"
import Img6 from "../assets/aloya.png"

/* ===== RASMLAR: yo'l yoki havola qo'yasan ===== */
const IMAGES = {
  p1: Img,
  p2: Img2,
  p3: Img4,
  p4: Img5,
  p5: Img3,
  p6: Img6,
};

const items = [
  { name: "Calathea Plant", text: "Bold patterned leaves that brighten any shelf.", price: "Rs. 359/-", img: IMAGES.p1 },
  { name: "Peace Lily", text: "Soft glossy foliage that calms the whole room.", price: "Rs. 399/-", img: IMAGES.p2 },
  { name: "Blue Cactus", text: "Tall, sculptural and happy with almost no water.", price: "Rs. 289/-", img: IMAGES.p3 },
  { name: "Monstera Deluxe", text: "Split leaves and a dramatic jungle look.", price: "Rs. 459/-", img: IMAGES.p4 },
  { name: "Tropical Leaf Plant", text: "Long, shiny leaves on golden stems.", price: "Rs. 419/-", img: IMAGES.p5 },
  { name: "Aloe Haworthia", text: "A tiny striped succulent for desks and sills.", price: "Rs. 329/-", img: IMAGES.p6 },
];

const hideBroken = (e) => e.currentTarget.classList.add("is-broken");

export default function Selling() {
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    ref.current.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="selling" id="selling" ref={ref}>
      <h2 className="sec-title selling__title" data-reveal>
        <span>Our Top Selling</span>
      </h2>

      <div className="selling__grid">
        {items.map((item) => (
          <article key={item.name} className="selling__card glass" data-reveal>
            <img
              className="selling__img"
              src={item.img}
              alt={item.name}
              onError={hideBroken}
            />

            <h3>{item.name}</h3>
            <p>{item.text}</p>

            <div className="selling__bottom">
              <strong>{item.price}</strong>
              <button className="selling__cart" aria-label={`Add ${item.name} to cart`}>
                <ShoppingBag size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}