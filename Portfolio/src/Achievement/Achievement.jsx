import React from "react";
import "./Achievement.css";

const achievements = [
  {
    name: "AWS Certification",
    field: "Cloud Computing",
    link: "YOUR_CERTIFICATE_LINK",
  },
  {
    name: "Python Certification",
    field: "Programming",
    link: "YOUR_CERTIFICATE_LINK",
  },
  {
    name: "AI Certification",
    field: "Artificial Intelligence",
    link: "YOUR_CERTIFICATE_LINK",
  },
];

function Achievement() {
  return (
    <section className="achievement-section" id="achievements">
      <h1 className="achievement-title">Achievements</h1>

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <div className="achievement-icon">🏆</div>

            <h2>{item.name}</h2>

            <p>{item.field}</p>

            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-link"
            >
              View Certificate ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievement;