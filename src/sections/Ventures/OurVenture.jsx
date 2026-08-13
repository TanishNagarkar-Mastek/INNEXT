import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import './OurVenture.css';

// 🟢 Background aur baaki sabhi images ko directly JSX mein import kar liya hai
import purpleBg from '../../assets/images/PartnerInnext/StrategicPartnerships-bg.png';
import centerImage from '../../assets/images/industry-center.png'; 
import edgeLogo from '../../assets/images/edge-logo.png'; 

const OurVenture = () => {
  return (
    <section className="ov-section">
      <div className="ov-container">
        
        <h2 className="ov-main-title">OUR VENTURE</h2>

        {/* 🟢 Background Image directly JSX inline style se dynamic set ho rahi hai */}
        <div 
          className="ov-card"
          style={{ backgroundImage: `url(${purpleBg})` }}
        >
          
          {/* LEFT COLUMN */}
          <div className="ov-left-col">
            <h3 className="ov-card-title">ONE PORTFOLIO. INFINITE POSSIBILITIES.</h3>
            
            <div className="ov-edge-logo-wrapper">
                <img src={edgeLogo} alt="EDGE" className="ov-edge-logo" />
            </div>

            <p className="ov-desc">
              Volteo Edge is redefining industrial connectivity with its IoT-first edge computing platform, enabling real-time data processing, operational intelligence, and scalable device management.
            </p>

            <ul className="ov-bullets">
              <li>
                <FaCheckCircle className="ov-check-icon" />
                <span>Real-time edge analytics for critical operations</span>
              </li>
              <li>
                <FaCheckCircle className="ov-check-icon" />
                <span>Secure, scalable and resilient architecture</span>
              </li>
              <li>
                <FaCheckCircle className="ov-check-icon" />
                <span>Driving efficiency, safety and sustainability</span>
              </li>
            </ul>
          </div>

          {/* CENTER COLUMN */}
          <div className="ov-center-col">
            <img src={centerImage} alt="Connected Industry" className="ov-center-img" />
          </div>

          {/* RIGHT COLUMN */}
          <div className="ov-right-col">
            <h4 className="ov-invest-label">INNEXT Ventures Investment</h4>
            <div className="ov-invest-amount">$1.5 Million</div>
            <p className="ov-invest-desc">Empowering the future of connected industries.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurVenture;