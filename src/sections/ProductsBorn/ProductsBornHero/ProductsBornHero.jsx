import React from "react";
import heroTitleImg from "../../../assets/images/INNEXT-Title (3).png";
import AskBar from "../../Home/AskBar/AskBar.jsx";
import herobg from "../../../assets/videos/products-bg.mp4";
import "./ProductsBornHero.css";

export default function ProductsBornHero() {
  return (
    <div className="hero-gradient-wrapper">
      <section className="products-hero-section">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="hero-video-bg"
        >
          <source src={herobg} type="video/mp4" />
        </video>

        <div className="hero-video-overlay"></div>

        <div className="products-hero-content">
          <div className="products-title-row">
            <span className="products-subtitle">PRODUCTS BORN IN</span>
            <img src={heroTitleImg} alt="INNEXT" className="products-logo-img" />
          </div>
          <h1 className="products-main-headline">
            Enterprise-ready products,<br />
            <span className="products-highlight">AI solutions</span> and <span className="products-highlight">accelerators</span> built<br />
            to solve real-world business challenges.
          </h1>
        </div>
        
        <div className="products-askbar-wrapper">
          <AskBar />
        </div>
      </section>
    </div>
  );
}