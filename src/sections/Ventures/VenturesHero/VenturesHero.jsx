import React from 'react';
import venturebg from "../../../assets/images/Ventures-bg-2.png";
import ScrollReveal from '../../../components/animations/ScrollReveal.jsx';
import './VenturesHero.css';

const VenturesHero = () => {
  return (
    <section className="vh-section">
      
      <div 
        className="vh-bg-fade" 
        style={{ backgroundImage: `url(${venturebg})` }}
      ></div>

      <div className="vh-bottom-gradient"></div>

      <div className="vh-container">
        
        <h1 className="vh-title">
          We back the <span className="vh-title-highlight">rebels</span><br />
          reshaping industry standards.
        </h1>

        <button className="vh-btn">
          Pitch your Vision <span className="vh-btn-arrow">→</span>
        </button>

      </div>
    </section>
  );
};

export default VenturesHero;