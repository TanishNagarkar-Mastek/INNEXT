import React, { useState, useEffect } from 'react';
import './AmbiListenHero.css';
import { FiClock, FiTarget, FiShield, FiDownload, FiX, FiUser, FiMail, FiArrowRight } from 'react-icons/fi';
import bgImage from '../../../assets/images/Ambilisten/Ambilisten-bg.png'; 

const AmbiListenHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (window.lenis) window.lenis.start();
    }
    
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (window.lenis) window.lenis.start();
    };
  }, [isModalOpen]);

  const handleDownload = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = '/Ambilisten_Broucher.pdf';
    link.download = 'Ambilisten_Broucher.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsModalOpen(false);
  };

  return (
    <section 
      className="al-hero-section" 
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="al-hero-container">
        <div className="al-hero-left">
          
          <span className="al-kicker">AI THAT LISTENS. SO YOU CAN FOCUS ON CARE.</span>
          
          <h1 className="al-title">Ambilisten.ai</h1>
          <h2 className="al-subtitle">Ambient AI for Clinical Documentation</h2>
          
          <p className="al-description">
            Ambilisten.ai listens to the visit, understands the clinical conversation, and turns it into a complete, EMR-ready note — before the doctor even leaves the room.
          </p>

          <div className="al-features-row">
            <div className="al-feature-item">
              <div className="al-icon-wrapper blue-icon">
                <FiClock />
              </div>
              <div className="al-feature-text">
                <h4>Save time</h4>
                <p>Focus on what matters most — your patients.</p>
              </div>
            </div>

            <div className="al-feature-item">
              <div className="al-icon-wrapper teal-icon">
                <FiTarget />
              </div>
              <div className="al-feature-text">
                <h4>Reduce burnout</h4>
                <p>Less documentation, more meaningful care.</p>
              </div>
            </div>

            <div className="al-feature-item">
              <div className="al-icon-wrapper green-icon">
                <FiShield />
              </div>
              <div className="al-feature-text">
                <h4>Improve accuracy</h4>
                <p>Structured, complete, EMR-ready notes.</p>
              </div>
            </div>
          </div>

          <div className="al-hero-actions">
            <button className="al-btn-primary" onClick={() => setIsModalOpen(true)}>
              Get Started
            </button>
          </div>

        </div>
      </div>

      {isModalOpen && (
        <div 
          className="al-hero-modal-overlay" 
          onClick={() => setIsModalOpen(false)}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="al-hero-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="al-hero-modal-header">
              <div className="al-hero-modal-header-left">
                <div className="al-hero-modal-icon-wrapper">
                  <FiDownload />
                </div>
                <div>
                  <h2 className="al-hero-modal-title">Download Resource</h2>
                  <p className="al-hero-modal-subtitle">Enter your details to get the Ambilisten.ai brochure.</p>
                </div>
              </div>
              <button className="al-hero-modal-close" onClick={() => setIsModalOpen(false)}>
                <FiX />
              </button>
            </div>

            <form className="al-hero-modal-form" onSubmit={handleDownload}>
              
              <div className="al-hero-form-group">
                <label>Name <span className="al-hero-req">*</span></label>
                <div className="al-hero-input-wrapper">
                  <FiUser className="al-hero-input-icon" />
                  <input type="text" placeholder="Enter your full name" required />
                </div>
              </div>

              <div className="al-hero-form-group">
                <label>Official Email id <span className="al-hero-req">*</span></label>
                <div className="al-hero-input-wrapper">
                  <FiMail className="al-hero-input-icon" />
                  <input type="email" placeholder="Enter your official email id" required />
                </div>
              </div>

              <div className="al-hero-modal-note">
                <p><strong>Please Note:</strong> By submitting your details, the document will automatically download to your device and open in a new tab for instant viewing.</p>
              </div>

              <div className="al-hero-modal-actions">
                <button type="button" className="al-hero-btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="al-hero-btn-submit">
                  Download & View <FiArrowRight className="al-hero-submit-arrow" />
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </section>
  );
};

export default AmbiListenHero;