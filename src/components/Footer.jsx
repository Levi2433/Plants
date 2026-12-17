import { useEffect, useRef, useState } from "react";
import { Sprout, Send, Check, Loader2 } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const ref = useRef(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = message.trim();

    if (value.length < 2) {
      setStatus({ type: "err", text: "Please write a message." });
      return;
    }

    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: value }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) throw new Error("send_failed");

      setDone(true);
      setMessage("");
      setStatus({ type: "ok", text: "Thanks! Your message was sent." });
      setTimeout(() => setDone(false), 3000);
    } catch {
      setStatus({ type: "err", text: "Something went wrong. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="footer" id="contact" ref={ref}>
      <div className="footer__grid">
        <div className="footer__brand" data-reveal>
          <a href="#home" className="footer__logo">
            <span className="footer__logo-icon">
              <Sprout size={34} />
            </span>
            Planto.
          </a>
          <p>
            Fresh, healthy plants for every home. We hand-pick each one so your
            space feels calm, green and alive.
          </p>
        </div>

        <div className="footer__links" data-reveal>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#plants">Plant Types</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Privacy</a></li>
          </ul>
        </div>

        <div className="footer__sub" data-reveal>
          <h4>Send Us a Message</h4>
          <form className="footer__form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Write your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Message"
              maxLength={1000}
            />
            <button type="submit" disabled={sending} aria-label="Send message">
              {sending ? (
                <Loader2 size={18} className="footer__spin" />
              ) : done ? (
                <Check size={18} />
              ) : (
                <>
                  SEND <Send size={14} />
                </>
              )}
            </button>
          </form>
          <p
            className={`footer__status ${status.type ? `footer__status--${status.type}` : ""}`}
            aria-live="polite"
          >
            {status.text}
          </p>
        </div>

        <div className="footer__social" data-reveal>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Twitter">TW</a>
          <a href="#" aria-label="LinkedIn">LI</a>
        </div>

        <p className="footer__copy" data-reveal>
          Planto © {new Date().getFullYear()}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}