import React from "react";
import bannerImage from "../assets/banner.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <img src={bannerImage} alt="Cancer awareness" className="hero-image" />
      <div className="hero-overlay">
        <h2>You Are Not Alone</h2>
        <p>
          Empowering hope, spreading awareness, and supporting every fighter on
          their journey.
        </p>
        <a href="#contact" className="hero-cta">
          Get Support
        </a>
      </div>
    </section>
  );
}
