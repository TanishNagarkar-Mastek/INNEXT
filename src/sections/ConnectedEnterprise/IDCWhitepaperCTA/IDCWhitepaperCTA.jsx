import React, { useState, useEffect } from 'react';
import { FiX, FiUser, FiMail, FiArrowRight } from "react-icons/fi";
import { HiOutlineDownload } from "react-icons/hi";
import "./IDCWhitepaperCTA.css";
import idcCtaBg from "../../../assets/images/Connected-Enterprise/idc-cta-bg.png"; 

const IDCWhitepaperCTA = () => {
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
    
    const pdfUrl = "/IDC-White-Paper.pdf";
    
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "IDC-White-Paper.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.open(pdfUrl, '_blank');
    setIsModalOpen(false);
  };

  return (
    <section className="idc-cta-section">
      <div className="container">
        <div 
          className="idc-cta-card" 
          style={{ backgroundImage: `url(${idcCtaBg})` }}
        >
          <div className="idc-cta-content">
            <h2 className="idc-cta-title">
              MIDDLE EAST MANUFACTURING <br /> ENTERS A NEW DIGITAL ERA
            </h2>
            <p className="idc-cta-desc">
              62% of manufacturers are now investing in AI-driven digital-first strategies to build smarter, more connected and future-ready operations.
            </p>
            <button className="idc-cta-btn" onClick={() => setIsModalOpen(true)}>
              DOWNLOAD <FiArrowRight className="idc-btn-arrow" />
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div 
          className="idc-modal-overlay" 
          onClick={() => setIsModalOpen(false)}
          data-lenis-prevent="true" 
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="idc-modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="idc-modal-header">
              <div className="idc-modal-header-left">
                <div className="idc-modal-icon-wrapper">
                  <HiOutlineDownload className="idc-modal-main-icon" />
                </div>
                <div>
                  <h2 className="idc-modal-title">Download Resource</h2>
                  <p className="idc-modal-subtitle">Enter your details to get the Manufacturing & ERP One-Pager.</p>
                </div>
              </div>
              <button className="idc-modal-close" onClick={() => setIsModalOpen(false)}>
                <FiX />
              </button>
            </div>

            <form className="idc-modal-form" onSubmit={handleDownload}>
              
              <div className="idc-form-group">
                <label>Name <span className="idc-req">*</span></label>
                <div className="idc-input-wrapper">
                  <FiUser className="idc-input-icon" />
                  <input type="text" placeholder="Enter your full name" required />
                </div>
              </div>

              <div className="idc-form-group">
                <label>Official Email id <span className="idc-req">*</span></label>
                <div className="idc-input-wrapper">
                  <FiMail className="idc-input-icon" />
                  <input type="email" placeholder="Enter your official email id" required />
                </div>
              </div>

              <div className="idc-modal-remark">
                <strong>Please Note:</strong> By submitting your details, the document will automatically download to your device and open in a new tab for instant viewing.
              </div>

              <div className="idc-modal-actions">
                <button type="button" className="idc-btn-cancel" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="idc-btn-submit">
                  Download & View <FiArrowRight className="idc-submit-arrow" />
                </button>
              </div>

            </form>

          </div>
        </div>
      )}
    </section>
  );
};

export default IDCWhitepaperCTA;