import React from 'react';
// Exact 5 icons matching your categories
import { FaBrain, FaRobot, FaShieldAlt, FaDatabase, FaNetworkWired } from 'react-icons/fa';
import './InvestmentFocus.css';

const focusData = [
  {
    icon: <FaBrain />,
    title: "Enterprise AI",
    description: "Intelligent systems that automate, augment and accelerate."
  },
  {
    icon: <FaRobot />,
    title: "Industry 4.0",
    description: "Smart factories, connected operations and automation at scale."
  },
  {
    icon: <FaShieldAlt />,
    title: "Cybersecurity",
    description: "Next-gen security for a digital-first and AI-powered world."
  },
  {
    icon: <FaDatabase />,
    title: "Cloud & Data Infra",
    description: "Scalable infrastructure and data platforms powering modern enterprises."
  },
  {
    icon: <FaNetworkWired />,
    title: "Deep Tech & Frontier",
    description: "Emerging technologies driving exponential possibilities."
  }
];

const InvestmentFocus = () => {
  return (
    <section className="if-section">
      <div className="if-container">
        
        {/* Header Section */}
        <div className="if-header">
          <h2 className="if-main-title">INVESTING IN THE FUTURE</h2>
          <p className="if-main-desc">
            We invest in Seed / Pre-Series A and Series A startups across the globe that are building transformative solutions in the technologies of tomorrow.
          </p>
        </div>

        {/* 5-Column Flex/Grid Layout */}
        <div className="if-grid">
          {focusData.map((item, index) => (
            <div key={index} className="if-item">
              <div className="if-icon-wrapper">
                {item.icon}
              </div>
              <h3 className="if-item-title">{item.title}</h3>
              <p className="if-item-desc">{item.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default InvestmentFocus;