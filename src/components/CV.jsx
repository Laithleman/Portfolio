import "./CV.css";

function CV() {
  return (
    <section className="cv" id="cv">

      {/* Download Button */}
      <div className="cv-download-wrapper">
        <a href="/cv-en.pdf" download className="cv-download">
          ⬇ Download CV
        </a>
      </div>

      {/* CV Image */}
      <div className="cv-image-wrapper">
        <img src="/cv-image.png" alt="CV" />
      </div>

      {/* Download Button Bottom */}
      <div className="cv-download-wrapper">
        <a href="/cv-en.pdf" download className="cv-download">
          ⬇ Download CV
        </a>
      </div>

    </section>
  );
}

export default CV;
