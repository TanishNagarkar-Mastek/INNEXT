import React, { useState, useEffect } from 'react';
import { FiArrowRight, FiX, FiUser, FiMail } from "react-icons/fi";
import { HiOutlineDownload } from "react-icons/hi";
import partnerBg from "../../../assets/images/partner-bg.png"; 
import "./ResourceDownloadCTA.css";

function ResourceDownloadCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Background & Lenis Scroll Lock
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
    
    // PDF file path (Make sure ye file public folder mein ho)
    const pdfUrl = "/Manufacturing_Beyond ERP_OnePager.pdf";
    
    // 1. Trigger automated download for user's device
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Manufacturing_Beyond_ERP_OnePager.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 2. Open the PDF in a new tab for immediate viewing (Enterprise / Premium experience)
    window.open(pdfUrl, '_blank');

    // Close the modal smoothly
    setIsModalOpen(false);
  };

  return (
    <>
      <section className="cta-section">
        <div className="container">
          <div 
            className="cta-card" 
            style={{ backgroundImage: `url(${partnerBg})` }}
          >
            <div className="cta-content">
              <h2>Discover How to Turn Your ERP into a System of Action</h2>
              <p>Explore Mastek’s vision for AI-powered, connected manufacturing operations.</p>
            </div>
         
            <button 
              className="cta-btn" 
              onClick={() => setIsModalOpen(true)}
              data-lenis-prevent="true"
            >
              <span>DOWNLOAD NOW</span>
              <FiArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* DOWNLOAD FORM MODAL */}
      {isModalOpen && (
        <div 
          className="vh-modal-overlay" 
          onClick={() => setIsModalOpen(false)}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="vh-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="vh-modal-header">
              <div className="vh-modal-header-left">
                <div className="vh-modal-icon-wrapper">
                  <HiOutlineDownload className="vh-modal-main-icon" />
                </div>
                <div>
                  <h2 className="vh-modal-title">Download Resource</h2>
                  <p className="vh-modal-subtitle">Enter your details to get the Manufacturing & ERP One-Pager.</p>
                </div>
              </div>
              <button className="vh-modal-close" onClick={() => setIsModalOpen(false)}>
                <FiX />
              </button>
            </div>

            <form className="vh-modal-form" onSubmit={handleDownload}>
              
              <div className="vh-form-group">
                <label>Name <span className="vh-req">*</span></label>
                <div className="vh-input-wrapper">
                  <FiUser className="vh-input-icon" />
                  <input type="text" placeholder="Enter your full name" required />
                </div>
              </div>

              <div className="vh-form-group">
                <label>Official Email id <span className="vh-req">*</span></label>
                <div className="vh-input-wrapper">
                  <FiMail className="vh-input-icon" />
                  <input type="email" placeholder="Enter your official email id" required />
                </div>
              </div>

              <div className="vh-modal-remark">
                <strong>Please Note:</strong> By submitting your details, the document will automatically download to your device and open in a new tab for instant viewing.
              </div>

              <div className="vh-modal-actions">
                <button type="button" className="vh-btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="vh-btn-submit">
                  Download & View <FiArrowRight className="vh-submit-arrow" />
                </button>
              </div>

            </form>

          </div>
        </div>
      )}
    </>
  );
}

export default ResourceDownloadCTA;