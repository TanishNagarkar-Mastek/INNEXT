import React, { useState, useEffect } from "react";
import "./CEHero.css";
import heroVideo from "../../../assets/videos/CE-bg.mp4";
import { FiX, FiUser, FiMail, FiPhone, FiMessageSquare, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { BiNetworkChart } from 'react-icons/bi';

const CEHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false); // 🟢 Naya state success message ke liye

  // Lenis & Background Scroll Lock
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAgreed) return; 
    setIsSubmitted(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsAgreed(false);
    }, 300);
  };

  return (
    <section className="ce-hero-container" style={{ zIndex: isModalOpen ? 999999 : 1 }}>

      <div className="ce-video-layer">
        <video
          className="ce-bg-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>

      <div className="ce-overlay">
        <div className="ce-hero-content">
          <div className="ce-capsule">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9944DE"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>Connected Enterprise</span>
          </div>

          <h1 className="ce-hero-title">
            <span className="ce-line-one">CONNECT EVERYTHING.</span>
            <span className="ce-line-two">EMPOWER <span className="sub-ce-line">EVERY OUTCOME.</span></span>
          </h1>

          <p className="ce-hero-subtitle">
            Connected Enterprise by Mastek brings together systems, data, people and processes to help you operate smarter, faster and future-ready.
          </p>

          <div className="ce-hero-buttons">
            <button className="ce-btn-purple" onClick={() => setIsModalOpen(true)}>
              EXPLORE CONNECTED ENTERPRISE →
            </button>
          </div>
        </div>
      </div>

      <div className="ce-hero-fade-bottom"></div>

    
      {isModalOpen && (
        <div 
          className="ce-modal-overlay" 
          onClick={closeModal}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="ce-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="ce-modal-header">
              <div className="ce-modal-header-left">
                <div className="ce-modal-icon-wrapper">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#448FFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                </div>
                <div>
                  <h2 className="ce-modal-title">Explore Solutions</h2>
                  <p className="ce-modal-subtitle">Connect with our enterprise experts today.</p>
                </div>
              </div>
              <button className="ce-modal-close" onClick={closeModal}>
                <FiX />
              </button>
            </div>

         
            {isSubmitted ? (
              <div className="ce-success-container">
                <FiCheckCircle className="ce-success-icon" />
                
                <h3 className="ce-success-title">Request Received</h3>
                <p className="ce-success-desc">Thank you for your interest. Our enterprise experts will connect with you shortly.</p>
                <button className="ce-btn-close-success" onClick={closeModal}>Done</button>
              </div>
            ) : (
              <form className="ce-modal-form" onSubmit={handleSubmit}>
                
                <div className="ce-form-group">
                  <label>Full Name <span className="ce-req">*</span></label>
                  <div className="ce-input-wrapper">
                    <FiUser className="ce-input-icon" />
                    <input type="text" placeholder="Enter your full name" required />
                  </div>
                </div>

                <div className="ce-form-group">
                  <label>Business Email Address <span className="ce-req">*</span></label>
                  <div className="ce-input-wrapper">
                    <FiMail className="ce-input-icon" />
                    <input type="email" placeholder="Enter your official email" required />
                  </div>
                </div>

                <div className="ce-form-group">
                  <label>Contact No. <span className="ce-req">*</span></label>
                  <div className="ce-input-wrapper">
                    <FiPhone className="ce-input-icon" />
                    <input type="tel" placeholder="Enter your contact number" required />
                  </div>
                </div>

                <div className="ce-form-group">
                  <label>How can we help? <span className="ce-optional">(Optional)</span></label>
                  <div className="ce-input-wrapper">
                    <FiMessageSquare className="ce-input-icon" />
                    <input type="text" placeholder="Briefly describe your requirement" />
                  </div>
                </div>

                <div className="ce-checkbox-group">
                  <input 
                    type="checkbox" 
                    id="privacyPolicy" 
                    checked={isAgreed}
                    onChange={(e) => setIsAgreed(e.target.checked)}
                    required
                  />
                  <label htmlFor="privacyPolicy">
                    Mastek may use your contact information to share updates about our products and services. You can unsubscribe anytime, check out our <a href="https://www.mastek.com/privacy-notice/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
                  </label>
                </div>

                <div className="ce-modal-actions">
                  <button type="button" className="ce-btn-cancel" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="ce-btn-submit" disabled={!isAgreed}>
                    Submit Details <FiArrowRight className="ce-submit-arrow" />
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
};

export default CEHero;