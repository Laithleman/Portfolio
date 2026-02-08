import "./About.css";
import { content } from "../data/content";

function About({ lang }) {
  const t = content[lang].about;

  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-text">
          <h2>
            {t.titleMain.split(" ")[0]} <span>{t.titleMain.split(" ").slice(1).join(" ")}</span>
          </h2>

          <p>{t.intro1}</p>
          <p>{t.intro2}</p>

          <div className="about-divider"></div>

          <h4>{t.passionTitle}</h4>

          <ul className="about-list">
            <li>
              <span>✍ {t.passions.writingTitle}:</span>
              <p>{t.passions.writingDesc}</p>
            </li>

            <li>
              <span>💡 {t.passions.techTitle}:</span>
              <p>{t.passions.techDesc}</p>
            </li>

            <li>
              <span>🌍 {t.passions.travelTitle}:</span>
              <p>{t.passions.travelDesc}</p>
            </li>
          </ul>
        </div>

        <div className="about-side">
          <img src="/pc2.png" alt="About" />

          <div className="contact-box">
            <h3>{t.contactTitle}</h3>

            <p><strong>{t.emailLabel}:</strong> laithsleman60@gmail.com</p>
            <p><strong>{t.phoneLabel}:</strong> +91 7986099983</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
