import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "E-Commerce Web App",
      image: "/pr2.png",
      description:
        "A modern e-commerce web application featuring product listings, responsive design, and a smooth shopping experience.",
      tech: "React, CSS, Next.js",
      live: "https://myshoppyy.netlify.app",
    },
    {
      title: "Sortify",
      image: "/pr1.png",
      description:
        "An interactive sorting visualizer that demonstrates data structures and algorithms with clear animations.",
      tech: "React, JavaScript, CSS",
      live: "https://dsa-vs.netlify.app",
    },
    {
      title: "Modern Dubai",
      image: "/pr3.png",
      description:
        "A clean and elegant static website showcasing modern architecture and lifestyle in Dubai.",
      tech: "JavaScript, CSS, HTML",
      live: "https://dubai-cs.netlify.app",
    },
    {
      title: "LaithVerse",
      image: "/pr4.png",
      description:
        "An interactive web-based game experience designed with dynamic logic and engaging UI elements.",
      tech: "React, JavaScript",
      live: "https://games-ll.netlify.app",
    },
  ];



  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              {/* IMAGE */}
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              {/* CONTENT */}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span>{project.tech}</span>

              <div className="project-links">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
