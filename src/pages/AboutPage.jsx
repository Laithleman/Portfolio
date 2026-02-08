import About from "../components/About";
import Skills from "../components/Skills";

function AboutPage({ lang }) {
  return (
    <>
      <About lang={lang} />
<Skills lang={lang} />
    </>
  );
}

export default AboutPage;
