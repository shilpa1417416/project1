import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">
      <header className="about-hero">
        <span>FRESHMART</span>
        <h1>Good Food, Happy Living! 🌿</h1>
        <p>Fresh groceries and quality food delivered to your doorstep.</p>
      </header>

      <section className="about-story">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=700"
          alt="Fresh groceries"
        />
        <div>
          <h2>Our Story</h2>
          <p>
            FreshMart makes grocery shopping simple. We bring fresh vegetables,
            quality meat and delicious food to your home at affordable prices.
          </p>
        </div>
      </section>

      <h2>Why Choose Us?</h2>
      <div className="about-grid">
        {[
          ["🥦", "Fresh Products"],
          ["🚚", "Fast Delivery"],
          ["💰", "Best Prices"],
          ["❤️", "Customer Care"]
        ].map(([icon, title]) => (
          <div className="about-card" key={title}>
            <span>{icon}</span>
            <h3>{title}</h3>
          </div>
        ))}
      </div>

      <Link className="about-btn" to="/home">Start Shopping →</Link>
    </div>
  );
}

export default AboutUs;