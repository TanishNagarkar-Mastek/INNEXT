import React, { useState, useEffect } from 'react';
import venturebg from "../../../assets/images/Ventures-bg1.png";
import ScrollReveal from '../../../components/animations/ScrollReveal.jsx';
import { FiX, FiUser, FiMail, FiBriefcase, FiFileText, FiArrowRight, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';
import { BiRocket, BiBulb } from 'react-icons/bi';
import './VenturesHero.css';

const VenturesHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      setTimeout(() => setIsSubmitted(false), 300);
    }
    
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section className="vh-section" style={{ zIndex: isModalOpen ? 999999 : 1 }}>
      
      <div 
        className="vh-bg-fade" 
        style={{ backgroundImage: `url(${venturebg})` }}
      ></div>

      <div className="vh-bg-overlay"></div>

      <div className="vh-bottom-gradient"></div>

      <div className="vh-container">
        
        <div className="vh-capsule">
          <div className="vh-capsule-icon-box">
            <FiTrendingUp className="vh-capsule-icon" />
          </div>
          <span>INNEXT Ventures</span>
        </div>

        <h1 className="vh-title">
          We back the <span className="vh-title-highlight">rebels</span><br />
          reshaping industry standards.
        </h1>

        <button className="vh-btn" onClick={() => setIsModalOpen(true)}>
          Pitch your Vision <span className="vh-btn-arrow">→</span>
        </button>

      </div>

      {isModalOpen && (
        <div 
          className="vh-modal-overlay" 
          onClick={closeModal}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()} 
        >
          <div className="vh-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="vh-modal-header">
              <div className="vh-modal-header-left">
                <div className="vh-modal-icon-wrapper">
                  <BiRocket className="vh-modal-main-icon" />
                </div>
                <div>
                  <h2 className="vh-modal-title">Pitch your vision</h2>
                  <p className="vh-modal-subtitle">Share your idea with us and let's build the next big solution together.</p>
                </div>
              </div>
              <button className="vh-modal-close" onClick={closeModal}>
                <FiX />
              </button>
            </div>

            {!isSubmitted ? (
              <form className="vh-modal-form" onSubmit={handleSubmit}>
                <div className="vh-form-row">
                  <div className="vh-form-group">
                    <label>Name <span className="vh-req">*</span></label>
                    <div className="vh-input-wrapper">
                      <FiUser className="vh-input-icon" />
                      <input type="text" placeholder="Full name" required />
                    </div>
                  </div>
                  <div className="vh-form-group">
                    <label>Official Email <span className="vh-req">*</span></label>
                    <div className="vh-input-wrapper">
                      <FiMail className="vh-input-icon" />
                      <input type="email" placeholder="Email id" required />
                    </div>
                  </div>
                </div>

                <div className="vh-form-group">
                  <label>Organization name <span className="vh-req">*</span></label>
                  <div className="vh-input-wrapper">
                    <FiBriefcase className="vh-input-icon" />
                    <input type="text" placeholder="Enter your organization name" required />
                  </div>
                </div>

                <div className="vh-form-group">
                  <label>Problem Statement <span className="vh-req">*</span></label>
                  <div className="vh-input-wrapper vh-align-start">
                    <FiFileText className="vh-input-icon vh-textarea-icon" />
                    <textarea placeholder="Describe the problem you're solving" rows="2" required></textarea>
                  </div>
                </div>

                <div className="vh-form-group">
                  <label>Use case or solutions <span className="vh-req">*</span></label>
                  <div className="vh-input-wrapper vh-align-start">
                    <BiBulb className="vh-input-icon vh-textarea-icon" />
                    <textarea placeholder="Describe your proposed solution" rows="2" required></textarea>
                  </div>
                </div>

                <div className="vh-modal-remark">
                  <strong>Please Note:</strong> Submitting an idea does not guarantee funding. All submissions will be carefully evaluated.
                </div>

                <div className="vh-modal-actions">
                  <button type="button" className="vh-btn-cancel" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="vh-btn-submit">
                    Submit Pitch <FiArrowRight className="vh-submit-arrow" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="vh-success-state">
                <FiCheckCircle className="vh-success-icon" />
                <h3 className="vh-success-title">Pitch Received</h3>
                <p className="vh-success-desc">
                  Thank you for sharing your vision. Our team will review your submission and reach out if it aligns with our current investment focus.
                </p>
                <button className="vh-btn-done" onClick={closeModal}>
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
};

export default VenturesHero;