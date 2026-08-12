import React from 'react';
import { FiTrendingUp } from 'react-icons/fi';
// 🟢 Import the background image
import venturebg from "../../assets/images/Ventures-bg.png";
import './VenturesHero.css';

const VenturesHero = () => {
  return (
    <section className="vh-section">
      
      {/* 🟢 NEW BACKGROUND DIV: 
          This takes the place of ::before so we can pass the imported image inline. 
          The CSS class .vh-bg-fade handles the smooth masking/fade effect. 
      */}
      <div 
        className="vh-bg-fade" 
        style={{ backgroundImage: `url(${venturebg})` }}
      ></div>

      <div className="vh-container">
        
        {/* Top Badge */}
        <div className="vh-badge">
          <FiTrendingUp className="vh-badge-icon" />
          <span>INNEXT Ventures</span>
        </div>

        {/* Main Title */}
        <h1 className="vh-title">
          INVESTING IN INNOVATION.<br />
          <span className="vh-title-light">CREATING </span>
          <span className="vh-title-highlight">WHAT’S NEXT.</span>
        </h1>

        {/* Description */}
        <p className="vh-desc">
          INNEXT Ventures is Mastek’s venture investment initiative focused on backing early-stage companies that are building transformative technologies and innovative business models.
        </p>

        {/* CTA Button */}
        <button className="vh-btn">
          PARTNER WITH INNEXT VENTURE <span className="vh-btn-arrow">→</span>
        </button>

      </div>
    </section>
  );
};

export default VenturesHero;