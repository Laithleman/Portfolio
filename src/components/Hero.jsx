import "./Hero.css";
import { TypeAnimation } from "react-type-animation";
import { content } from "../data/content";

function Hero({ lang }) {
  const t = content[lang]?.hero;
  if (!t) return null;

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-text">
          <h3>{t.greeting}</h3>

          <h1>
            {t.n} <span className="name">{t.name}</span>
          </h1>

          <TypeAnimation
            sequence={[
              `${t.webRole}\n${t.webSkills.join("\n")}`,
              2000,
              "",
              `${t.cloudRole}\n${t.cloudSkills.join("\n")}`,
              2000,
              "",
            ]}
            speed={55}
            deletionSpeed={40}
            repeat={Infinity}
            wrapper="div"
            className="type-text"
          />
        </div>

        <div className="hero-image">
          <div className="hero-image-box">
            <img src="/pc1.png" alt="Hero illustration" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
