import React, { useState, useEffect } from "react";
import { FiArrowRight, FiX, FiUser, FiMail, FiBriefcase, FiFileText, FiCheckCircle } from "react-icons/fi";
import { BiRocket, BiBulb } from 'react-icons/bi';
import partnerBg from "../../../assets/images/partner-bg.png"; 
import "./VenturesBottomCTA.css";

function VenturesBottomCTA() {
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
    <section className="vcta-section" style={{ zIndex: isModalOpen ? 999999 : 1, position: 'relative' }}>
      <div className="vcta-container">
        <div 
          className="vcta-card" 
          style={{ backgroundImage: `url(${partnerBg})` }}
        >
          <div className="vcta-content">
            <h2>Let's build the future together.</h2>
            <p>Partner with INNEXT Ventures and co-create what's next.</p>
          </div>
      
          <button onClick={() => setIsModalOpen(true)} className="vcta-btn">
            <span>Pitch your vision</span>
            <FiArrowRight />
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div 
          className="vcta-modal-overlay" 
          onClick={closeModal}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()} 
        >
          <div className="vcta-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="vcta-modal-header">
              <div className="vcta-modal-header-left">
                <div className="vcta-modal-icon-wrapper">
                  <BiRocket className="vcta-modal-main-icon" />
                </div>
                <div>
                  <h2 className="vcta-modal-title">Pitch your vision</h2>
                  <p className="vcta-modal-subtitle">Share your idea with us and let's build the next big solution together.</p>
                </div>
              </div>
              <button className="vcta-modal-close" onClick={closeModal}>
                <FiX />
              </button>
            </div>

            {!isSubmitted ? (
              <form className="vcta-modal-form" onSubmit={handleSubmit}>
                <div className="vcta-form-row">
                  <div className="vcta-form-group">
                    <label>Name <span className="vcta-req">*</span></label>
                    <div className="vcta-input-wrapper">
                      <FiUser className="vcta-input-icon" />
                      <input type="text" placeholder="Full name" required />
                    </div>
                  </div>
                  <div className="vcta-form-group">
                    <label>Official Email <span className="vcta-req">*</span></label>
                    <div className="vcta-input-wrapper">
                      <FiMail className="vcta-input-icon" />
                      <input type="email" placeholder="Email id" required />
                    </div>
                  </div>
                </div>

                <div className="vcta-form-group">
                  <label>Organization name <span className="vcta-req">*</span></label>
                  <div className="vcta-input-wrapper">
                    <FiBriefcase className="vcta-input-icon" />
                    <input type="text" placeholder="Enter your organization name" required />
                  </div>
                </div>

                <div className="vcta-form-group">
                  <label>Problem Statement <span className="vcta-req">*</span></label>
                  <div className="vcta-input-wrapper vcta-align-start">
                    <FiFileText className="vcta-input-icon vcta-textarea-icon" />
                    <textarea placeholder="Describe the problem you're solving" rows="2" required></textarea>
                  </div>
                </div>

                <div className="vcta-form-group">
                  <label>Use case or solutions <span className="vcta-req">*</span></label>
                  <div className="vcta-input-wrapper vcta-align-start">
                    <BiBulb className="vcta-input-icon vcta-textarea-icon" />
                    <textarea placeholder="Describe your proposed solution" rows="2" required></textarea>
                  </div>
                </div>

                <div className="vcta-modal-remark">
                  <strong>Please Note:</strong> Submitting an idea does not guarantee funding. All submissions will be carefully evaluated.
                </div>

                <div className="vcta-modal-actions">
                  <button type="button" className="vcta-btn-cancel" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="vcta-btn-submit">
                    Submit Pitch <FiArrowRight className="vcta-submit-arrow" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="vcta-success-state">
                <FiCheckCircle className="vcta-success-icon" />
                <h3 className="vcta-success-title">Pitch Received</h3>
                <p className="vcta-success-desc">
                  Thank you for sharing your vision. Our team will review your submission and reach out if it aligns with our current investment focus.
                </p>
                <button className="vcta-btn-done" onClick={closeModal}>
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
}

export default VenturesBottomCTA;