import { useEffect, useRef } from "react";
import { Star, StarHalf, Quote } from "lucide-react";
import "./Customer.css";


const IMAGES = {
  a1: "https://i.pravatar.cc/160?img=12",
  a2: "https://i.pravatar.cc/160?img=47",
  a3: "https://i.pravatar.cc/160?img=33",
};

const reviews = [
  {
    name: "Maxn Raval",
    img: IMAGES.a1,
    text: "The plant arrived fresh, healthy and perfectly packed. My desk finally feels alive, and the care tips were super helpful.",
  },
  {
    name: "Venely K",
    img: IMAGES.a2,
    text: "Gorgeous pots and even better plants. Delivery was fast, and everything looks exactly like the photos on the site.",
  },
  {
    name: "Lii Thakur",
    img: IMAGES.a3,
    text: "I was nervous about keeping plants alive, but these are so easy to care for. Already ordered two more for the bedroom.",
  },
];

const hideBroken = (e) => e.currentTarget.classList.add("is-broken");

export default function Customer() {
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
      { threshold: 0.2 }
    );
    ref.current.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="customer" id="reviews" ref={ref}>
      <h2 className="sec-title customer__title" data-reveal>
        <span>Customer Review</span>
      </h2>

      <div className="customer__grid">
        {reviews.map((r) => (
          <article key={r.name} className="customer__card glass" data-reveal>
            <Quote className="customer__quote" />

            <div className="customer__head">
              <img
                className="customer__avatar"
                src={r.img}
                alt={r.name}
                onError={hideBroken}
              />
              <div>
                <h3>{r.name}</h3>
                <div className="customer__stars">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} fill="#facc15" stroke="#facc15" />
                  ))}
                  <StarHalf fill="#facc15" stroke="#facc15" />
                </div>
              </div>
            </div>

            <p>{r.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}