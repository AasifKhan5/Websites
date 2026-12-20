import React from "react";
import Typewriter from "typewriter-effect";
import "./Home.css";
import profile from "../assets/hero.png";

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-7 col-md-12 home-content">

            <h2 className="home-hello">Hi,</h2>

            <h1 className="home-name">
              I'm <span>Aasif Khan</span>
            </h1>

            {/* Typewriter Animation */}
            <div className="typing-container">
              <Typewriter
                options={{
                  strings: [
                    "Software Developer",
                    "Full Stack Developer",
                    "AI/ML Engineer"
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 70,
                  deleteSpeed: 40
                }}
              />
            </div>

            <p className="home-description">
              I am a passionate Software Developer,
              Full Stack Developer and AI/ML Engineer
              who loves building modern, scalable
              and intelligent applications.
            </p>

            {/* Social Links */}
            <div className="social-links">

              <a
                href="https://github.com/aasifkhancse"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <i className="bi bi-github"></i>
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/aasifkhan05"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <i className="bi bi-linkedin"></i>
                LinkedIn
              </a>

              <a
                href="https://drive.google.com/file/d/173eOkcwI6S5YrA4BHm4SkAQgc2hmz4ye/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <i className="bi bi-file-earmark-text"></i>
                Resume
              </a>

            </div>
          </div>

          {/* Right Profile Image */}
          <div className="col-lg-5 col-md-12 home-image">
            <div className="profile-circle">
              <img
                src={profile}
                alt="Aasif Khan"
                className="profile-img"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;