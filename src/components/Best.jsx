import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Best.css";
import Img from "../assets/img2.png"
import Img2 from "../assets/img3.png"
import Img3 from "../assets/img4.png"
import Img4 from "../assets/kaktuz.png"
const IMAGES = {
  b1: Img,
  b2: Img2,
  b3: Img3,
  b4: Img4,
};

const slides = [
  {
    title: "We Have Small And Best O2 Plants Collection's",
    text1: "Fill your home with plants that release fresh oxygen all day long and keep the air clean, light and calm.",
    text2: "Every plant is hand-picked, healthy and ready to grow. Pick your favorite and let your space breathe again.",
    img: IMAGES.b1,
  },
  {
    title: "Fresh Air Starts With One Leafy Friend",
    text1: "Peace lilies are famous for cleaning the air and thriving in soft, indirect light.",
    text2: "Their glossy leaves and quiet white blooms make any corner feel peaceful and finished.",
    img: IMAGES.b2,
  },
  {
    title: "Tall, Bright And Full Of Life",
    text1: "Long shiny leaves on golden stems bring a tropical mood to living rooms and offices.",
    text2: "They grow fast, need little attention and give your space an instant fresh look.",
    img: IMAGES.b3,
  },
  {
    title: "Tiny Succulents, Big Oxygen Boost",
    text1: "Small striped succulents fit on any desk or windowsill and ask for almost nothing.",
    text2: "Water them once in a while, give them light, and they will stay beautiful for years.",
    img: IMAGES.b4,
  },
];

const pad = (n) => String(n).padStart(2, "0");
const hideBroken = (e) => e.currentTarget.classList.add("is-broken");

export default function Best() {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  // Avtomatik almashish (kursor ustida to'xtaydi)
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, 5000);
    return () => clearTimeout(t);
  }, [index, paused]);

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
    <section className="best" id="best" ref={ref}>
      <h2 className="sec-title best__title" data-reveal>
        <span>Our Best o2</span>
      </h2>

      <div className="best__wrap">
        <div
          className="best__card glass"
          data-reveal
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <img
            key={slide.img}
            className="best__img"
            src={slide.img}
            alt={slide.title}
            onError={hideBroken}
          />

          <div className="best__info" key={slide.title}>
            <h3>{slide.title}</h3>
            <p>{slide.text1}</p>
            <p>{slide.text2}</p>

            <div className="best__actions">
              <button className="btn-outline">Explore</button>

              <div className="best__nav">
                <button onClick={prev} aria-label="Previous">
                  <ChevronLeft size={20} />
                </button>
                <span>
                  <b>{pad(index + 1)}</b>/{pad(slides.length)}
                </span>
                <button onClick={next} aria-label="Next">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="best__dots" data-reveal>
          {slides.map((_, i) => (
            <button
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}