import "./Hero2.css";
import { content } from "../data/content";

function Hero2({ lang }) {
  const t = content[lang]?.hero2;
  if (!t) return null;

  return (
    <section className="hero2">
      <div className="hero2-container">

        <div className="hero-text">
          <h1>
            {t.title.split(" ").slice(0, 2).join(" ")}{" "}
            <span style={{ color: "#b56bff" }}>
              {t.title.split(" ").slice(2).join(" ")}
            </span>
          </h1>

          <br />
          <h4>{t.p1}</h4>
          <br />
          <h4>{t.p2}</h4>
          <br />
          <h4>{t.p3}</h4>
          <br />
          <h4>{t.p4}</h4>
        </div>

        <div className="hero2-image">
          <div className="image-placeholder">
            <img src="/my-pc.png" alt="About illustration" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero2;
