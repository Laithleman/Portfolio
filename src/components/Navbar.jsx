import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { content } from "../data/content";
import { useState } from "react";
import { useEffect } from "react";
function Navbar({ lang, toggleLang }) {
  const t = content[lang].nav;
  const [open, setOpen] = useState(false);
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const onScroll = () => {
    setScrolled(window.scrollY > 50);
  };
  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);
  return (
<nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">

        {/* LOGO */}
        <div className="logo">
          <NavLink
            to="/"
            className="logo-link"
            onClick={() => setOpen(false)}
          >
            Laith
          </NavLink>
        </div>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* LINKS */}
        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li>
            <NavLink
              to="/"
              end
              className="nav-item"
              onClick={() => setOpen(false)}
            >
              {t.home}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className="nav-item"
              onClick={() => setOpen(false)}
            >
              {t.about}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/projects"
              className="nav-item"
              onClick={() => setOpen(false)}
            >
              {t.projects}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/cv"
              className="nav-item"
              onClick={() => setOpen(false)}
            >
              {t.cv}
            </NavLink>
          </li>

          <li
            className="lang-btn"
            onClick={() => {
              toggleLang();
              setOpen(false);
            }}
          >
            {t.lang}
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
