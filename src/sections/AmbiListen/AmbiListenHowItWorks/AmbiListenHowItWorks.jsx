import React, { useState, useEffect } from 'react';
import './AmbiListenHowItWorks.css';
import { FiArrowRight, FiDownload, FiX, FiUser, FiMail } from 'react-icons/fi';

const stepsData = [
  {
    num: "1",
    title: "Start the Visit",
    desc: "Click to start Ambilisten.ai (works in the background)."
  },
  {
    num: "2",
    title: "AI Listens & Understands",
    desc: "Captures the conversation, recognizes context and medical terms."
  },
  {
    num: "3",
    title: "Note is Generated",
    desc: "Get a structured, EMR-ready note — instantly."
  },
  {
    num: "4",
    title: "Review & Save",
    desc: "Make quick edits if needed and save to your EMR."
  }
];

const AmbiListenHowItWorks = () => {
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
    <section className="al-hiw-wrapper">
      <div className="al-hiw-top-section">
        <div className="al-hiw-container">
          
          <div className="al-hiw-header">
            <div className="al-hiw-header-left">
              <span className="al-hiw-kicker">HOW IT WORKS</span>
              <h2 className="al-hiw-title">Simple. Seamless. Powerful.</h2>
            </div>
            <div className="al-hiw-header-right">
              <p>Get started in minutes and see the difference in your daily workflow.</p>
            </div>
          </div>

          <div className="al-hiw-steps-row">
            {stepsData.map((step, index) => (
              <React.Fragment key={index}>
                <div className="al-hiw-step-card">
                  <div className="al-hiw-step-num">{step.num}</div>
                  <div className="al-hiw-step-content">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
                {index < stepsData.length - 1 && (
                  <div className="al-hiw-step-arrow">
                    <FiArrowRight />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

        </div>
      </div>

      <div className="al-hiw-cta-banner">
        <div className="al-hiw-container al-cta-flex">
          <h3 className="al-cta-text">
            Ready to experience the future<br />of clinical documentation?
          </h3>
          
          <button className="al-cta-btn" onClick={() => setIsModalOpen(true)}>
            Get Started <FiArrowRight className="al-cta-btn-icon" />
          </button>
          
          <div className="al-cta-divider"></div>
          
          <div className="al-cta-contact">
            <span>Have questions?</span>
            <a href="#contact">Talk to our team <FiArrowRight className="al-link-icon" /></a>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div 
          className="al-hiw-modal-overlay" 
          onClick={() => setIsModalOpen(false)}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="al-hiw-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="al-hiw-modal-header">
              <div className="al-hiw-modal-header-left">
                <div className="al-hiw-modal-icon-wrapper">
                  <FiDownload />
                </div>
                <div>
                  <h2 className="al-hiw-modal-title">Download Resource</h2>
                  <p className="al-hiw-modal-subtitle">Enter your details to get the Ambilisten.ai brochure.</p>
                </div>
              </div>
              <button className="al-hiw-modal-close" onClick={() => setIsModalOpen(false)}>
                <FiX />
              </button>
            </div>

            <form className="al-hiw-modal-form" onSubmit={handleDownload}>
              
              <div className="al-hiw-form-group">
                <label>Name <span className="al-hiw-req">*</span></label>
                <div className="al-hiw-input-wrapper">
                  <FiUser className="al-hiw-input-icon" />
                  <input type="text" placeholder="Enter your full name" required />
                </div>
              </div>

              <div className="al-hiw-form-group">
                <label>Official Email id <span className="al-hiw-req">*</span></label>
                <div className="al-hiw-input-wrapper">
                  <FiMail className="al-hiw-input-icon" />
                  <input type="email" placeholder="Enter your official email id" required />
                </div>
              </div>

              <div className="al-hiw-modal-note">
                <p><strong>Please Note:</strong> By submitting your details, the document will automatically download to your device and open in a new tab for instant viewing.</p>
              </div>

              <div className="al-hiw-modal-actions">
                <button type="button" className="al-hiw-btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="al-hiw-btn-submit">
                  Download & View <FiArrowRight className="al-hiw-submit-arrow" />
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </section>
  );
};

export default AmbiListenHowItWorks;