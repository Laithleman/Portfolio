import "./Skills.css";
import { content } from "../data/content";

import {
  SiNetlify,
  SiSlack,
  SiPostman,
  SiMysql,
  SiNextdotjs,
  SiAmazonwebservices,
} from "react-icons/si";
import { FaMicrosoft } from "react-icons/fa";


import { FaCode } from "react-icons/fa";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";

import { SiCplusplus } from "react-icons/si";

function Skills({ lang }) {
  const t = content[lang].skills;

 const skills = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <SiNextdotjs />, name: "Next.js" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" },
  { icon: <SiMysql />, name: "MySQL" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <FaJava />, name: "Java" },
  { icon: <SiCplusplus />, name: "C++" },

  // ☁️ CLOUD (CORRECT)
  { icon: <SiAmazonwebservices />, name: "AWS" },
{ icon: <FaMicrosoft/>, name: "Microsoft Azure" },
];



  const tools = [
    { icon: <FaCode />, name: "VS Code" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <SiNetlify />, name: "Netlify" },
    { icon: <SiSlack />, name: "Slack" },
    { icon: <SiPostman />, name: "Postman" },
  ];

  const certifications = [
    { image: "/react.png", title: "JavaScript" },
    { image: "/cer1.png", title: "Mastering Data Structures and Algorithms" },
    { image: "/cer2.png", title: "AWS" },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        {/* SKILLS */}
        <h2>
          {t.title.split(" ")[0]}{" "}
          <span style={{ color: "#b56bff" }}>
            {t.title.split(" ").slice(1).join(" ")}
          </span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>

        {/* TOOLS */}
        <h2 style={{ marginTop: "80px" }}>
          <span style={{ color: "#b56bff" }}>{t.toolsTitle}</span>
        </h2>

        <div className="skills-grid">
          {tools.map((tool, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{tool.icon}</div>
              <span>{tool.name}</span>
            </div>
          ))}
        </div>

        {/* CERTIFICATIONS */}
        <h2 style={{ marginTop: "80px" }}>
          {t.certTitle.split(" ")[0]}{" "}
          <span style={{ color: "#b56bff" }}>
            {t.certTitle.split(" ").slice(1).join(" ")}
          </span>
        </h2>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div className="cert-card" key={index}>
              <img src={cert.image} alt={cert.title} />
              <p>{cert.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
