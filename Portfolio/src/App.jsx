import React from "react";
import Navbar from "./Navbar/Navbar.jsx";
import Home from "./Home/Home.jsx";
import Skills from "./Skills/Skills.jsx";
import Achievement from "./Achievement/Achievement.jsx";
import Project from "./Project/Project.jsx";
import Contact from "./Contact/Contact.jsx";
function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Home />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="achievements">
        <Achievement />
      </section>

      <section id="projects">
        <Project />
      </section>

      <section id="contact">
        <Contact/>
      </section>
    </>
  );
}

export default App;