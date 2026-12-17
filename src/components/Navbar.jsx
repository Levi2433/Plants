import { useEffect, useState } from "react";
import { Sprout, Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import "./Navbar.css";

const types = ["Indoor Plants", "Succulents", "Flowering", "Air Purifying"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a href="#home" className="nav__logo">
        <span className="nav__logo-icon">
          <Sprout size={22} />
        </span>
        Planto.
      </a>

      <nav className={`nav__links ${open ? "nav__links--open" : ""}`}>
        <a href="#home" onClick={() => setOpen(false)}>Home</a>

        <div className="nav__dropdown">
          <a href="#plants">
            Plants Type <ChevronDown size={14} />
          </a>
          <ul className="nav__menu">
            {types.map((t) => (
              <li key={t}>
                <a href="#plants">{t}</a>
              </li>
            ))}
          </ul>
        </div>

        <a href="#plants" onClick={() => setOpen(false)}>More</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>

      <div className="nav__actions">
        <button className="nav__icon" aria-label="Search">
          <Search size={19} />
        </button>
        <button className="nav__icon nav__cart" aria-label="Cart">
          <ShoppingBag size={19} />
          <span className="nav__badge">2</span>
        </button>
        <button
          className="nav__icon nav__burger"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}