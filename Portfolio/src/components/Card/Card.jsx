import React from "react";
import "./Card.css";

function Card({ title, icon, items }) {
  return (
    <div className="skill-card">
      <div className="card-heading">
        <span className="card-icon">{icon}</span>
        <h3>{title}</h3>
      </div>

      {items.map((item, index) => (
        <div className="skill-item" key={index}>
          <div className="skill-label">
            <span>{item.name}</span>
            <span>{item.percent}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${item.percent}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;