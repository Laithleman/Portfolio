import Hero from "../components/Hero";
import Hero2 from "../components/Hero2";

function Home({ lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Hero2 lang={lang} />
    </>
  );
}

export default Home;
