import React, { useState, useEffect, useRef } from 'react';
import { FiShare2, FiX, FiUser, FiMail, FiPhone, FiInfo, FiMessageCircle, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import './PartnerHero.css';

const statsData = [
  { end: 180, suffix: "+", label: "Startup Partners" },
  { end: 25, suffix: "+", label: "Countries" },
  { end: 50, suffix: "+", label: "Co-created Solutions" },
  { end: 100, suffix: "+", label: "Active Engagements" }
];

const StatCounter = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          let startTime = null;
          const duration = 2000;
          
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3); 
            
            setCount(Math.floor(easeProgress * end));
            
            if (progress < 1) {
              window.requestAnimationFrame(animate);
            }
          };
          window.requestAnimationFrame(animate);
        } else {
          setCount(0);
        }
      },
      { threshold: 0.5 } 
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) observer.unobserve(countRef.current);
    };
  }, [end]);

  return (
    <div className="partner-stat-item" ref={countRef}>
      <h3 className="partner-stat-num">{count}{suffix}</h3>
      <p className="partner-stat-label">{label}</p>
    </div>
  );
};

const PartnerHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    <section className="partner-hero-section" style={{ zIndex: isModalOpen ? 999999 : 1 }}>
      <div className="partner-hero-content-wrapper">
        
        <div className="partner-badge">
          <FiShare2 className="partner-badge-icon" />
          <span>Partner with INNEXT</span>
        </div>

        <h1 className="partner-main-title">
          INNOVATE TOGETHER. <br />
          <span className="partner-title-highlight">TRANSFORM TOGETHER.</span>
        </h1>

        <p className="partner-description">
          INNEXT brings innovation and ecosystem together. We collaborate with visionary partners to co-create, co-sell, and deliver next-gen solutions that drive real impact.
        </p>

        <div className="partner-cta-wrapper">
          <button className="partner-hero-btn" onClick={() => setIsModalOpen(true)}>
            PARTNER WITH INNEXT <span>→</span>
          </button>
        </div>

      </div>

      <div className="partner-stats-strip-container">
        <div className="partner-stats-card">
          {statsData.map((stat, index) => (
            <StatCounter 
              key={index} 
              end={stat.end} 
              suffix={stat.suffix} 
              label={stat.label} 
            />
          ))}
        </div>
      </div>

      {/* COMPACT MODAL FOR PARTNER WITH INNEXT */}
      {isModalOpen && (
        <div 
          className="ph-modal-overlay" 
          onClick={closeModal}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="ph-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="ph-modal-header">
              <div className="ph-modal-header-left">
                <div className="ph-modal-icon-wrapper">
                  <FiShare2 className="ph-modal-main-icon" />
                </div>
                <div>
                  <h2 className="ph-modal-title">Partner with INNEXT</h2>
                  <p className="ph-modal-subtitle">Join our ecosystem of visionary innovators.</p>
                </div>
              </div>
              <button className="ph-modal-close" onClick={closeModal}>
                <FiX />
              </button>
            </div>

            {isSubmitted ? (
              <div className="ph-success-container">
                <FiCheckCircle className="ph-success-icon" />
                <h3 className="ph-success-title">Submission Successful</h3>
                <p className="ph-success-desc">We will review your submission and get back shortly.</p>
                <button className="ph-btn-close-success" onClick={closeModal}>Close</button>
              </div>
            ) : (
              <form className="ph-modal-form" onSubmit={handleSubmit}>
                
                <div className="ph-form-row">
                  <div className="ph-form-group">
                    <label>Name <span className="ph-req">*</span></label>
                    <div className="ph-input-wrapper">
                      <FiUser className="ph-input-icon" />
                      <input type="text" placeholder="Full name" required />
                    </div>
                  </div>

                  <div className="ph-form-group">
                    <label>Contact Number <span className="ph-req">*</span></label>
                    <div className="ph-input-wrapper">
                      <FiPhone className="ph-input-icon" />
                      <input type="tel" placeholder="Phone number" required />
                    </div>
                  </div>
                </div>

                <div className="ph-form-group">
                  <label>Business Email <span className="ph-req">*</span></label>
                  <div className="ph-input-wrapper">
                    <FiMail className="ph-input-icon" />
                    <input type="email" placeholder="Official email address" required />
                  </div>
                </div>

                <div className="ph-form-group">
                  <label>Brief description of your solutions/services <span className="ph-req">*</span></label>
                  <div className="ph-input-wrapper">
                    <FiInfo className="ph-input-icon" />
                    <input type="text" placeholder="What do you specialize in?" required />
                  </div>
                </div>

                <div className="ph-form-group">
                  <label>Why do you want to engage with Mastek? <span className="ph-req">*</span></label>
                  <div className="ph-input-wrapper">
                    <FiMessageCircle className="ph-input-icon" />
                    <input type="text" placeholder="State your purpose of partnership" required />
                  </div>
                </div>

                {/* 🟢 UPDATED COMPLIANCE TEXT */}
                <div className="ph-checkbox-group">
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

                <div className="ph-modal-actions">
                  <button type="button" className="ph-btn-cancel" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="ph-btn-submit" disabled={!isAgreed}>
                    Submit <FiArrowRight className="ph-submit-arrow" />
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

export default PartnerHero;