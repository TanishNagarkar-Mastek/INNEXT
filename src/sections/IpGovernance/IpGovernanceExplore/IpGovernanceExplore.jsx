import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './IpGovernanceExplore.css';
import ipPortfolioImg from '../../../assets/images/Ip-Governance/Ip-portfolio.png'; 

const IpGovernanceExplore = () => {
  return (
    <section className="eip-section">
      <div className="eip-container">
        
        {/* Left Content Area */}
        <div className="eip-content">
          <h2 className="eip-title">EXPLORE OUR IP PORTFOLIO</h2>
          
          {/* Purple Divider Line */}
          <div className="eip-divider"></div>
          
          <p className="eip-desc">
            Our diverse portfolio spans multiple domains and industries, reflecting our commitment to innovation and excellence
          </p>
          
          <button className="eip-btn">
            <span>EXPLORE OUR IP PORTFOLIO</span>
            <FiArrowRight className="eip-btn-icon" />
          </button>
        </div>

        {/* Right Image Area */}
        <div className="eip-image-wrapper">
          
          <img 
            src={ipPortfolioImg}
            alt="IP Portfolio Illustration" 
            className="eip-image" 
          />
        </div>

      </div>
    </section>
  );
};

export default IpGovernanceExplore;