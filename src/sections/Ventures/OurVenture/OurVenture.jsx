import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import ScrollReveal from '../../../components/animations/ScrollReveal';
import './OurVenture.css';
import volteoThumbnail from '../../../assets/images/ventures/volteo-video-thumbnail.png';

const OurVenture = () => {
  return (
    <section className="ov-section">
      <div className="ov-container">
        
        <ScrollReveal>
          <div className="ov-text-layer">
            <h2 className="ov-intro-text">
              We invest in <span className='h-ov-intro-text'>Seed / Pre-Series A </span>
              and Series A startups across the globe
              that are building transformative solutions
              in the technologies of tomorrow.
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="ov-card-layer">
            <div className="ov-card">
              <div className="ov-left-col">
                <div className="ov-overline">
                  OUR VENTURE <span className="ov-line"></span>
                </div>
                
                <h3 className="ov-card-title">Volteo Edge</h3>
                
                <p className="ov-desc">
                  We invested $1.5M in Volteo Edge to power the future of connected industries with real-time edge intelligence.
                </p>
                
                <p className="ov-desc">
                  Their IoT-first edge computing platform delivers real-time analytics, operational intelligence, and scalable device management.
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

                <button className="ov-btn">
                  Learn More About Volteo Edge <FiArrowRight className="ov-btn-icon" />
                </button>
              </div>

              <div className="ov-right-col">
                <img src={volteoThumbnail} alt="Volteo Edge Video" className="ov-thumbnail" />
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default OurVenture;