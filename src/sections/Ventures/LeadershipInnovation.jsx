import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import './LeadershipInnovation.css';

const leadershipData = [
  {
    abbr: "CTIO",
    role: "Chief Technology & Innovation Officer",
    desc: "Driving technology vision and innovation strategy to build future-ready solutions."
  },
  {
    abbr: "CFO",
    role: "Chief Financial Officer",
    desc: "Ensuring financial stability and strategic growth through responsible stewardship."
  },
  {
    abbr: "CEO",
    role: "Chief Executive Officer",
    desc: "Leading with purpose and driving the overall vision, growth, and impact."
  },
  {
    abbr: "GEO PRESIDENTS",
    role: "Global & Regional Presidents",
    desc: "Championing regional leadership and driving impactful growth worldwide."
  },
  {
    abbr: "COO",
    role: "Chief Operating Officer",
    desc: "Optimizing operations and driving efficiency to deliver sustainable excellence."
  }
];

const LeadershipInnovation = () => {
  return (
    <section className="ldr-section">
      <div className="ldr-container">
        
        {/* Header Section */}
        <div className="ldr-header">
          <h2 className="ldr-main-title">LEADERSHIP DRIVING INNOVATION</h2>
          <p className="ldr-main-desc">
            We invest in Seed / Pre-Series A and Series A startups across the globe that are building transformative solutions in the technologies of tomorrow.
          </p>
        </div>

        {/* 5-Column Flex Layout */}
        <div className="ldr-grid">
          {leadershipData.map((item, index) => (
            <div key={index} className="ldr-card">
              
              {/* Card Header (Icon + Abbreviation) */}
              <div className="ldr-card-header">
                <FaCheckCircle className="ldr-check-icon" />
                <h3 className="ldr-abbr">{item.abbr}</h3>
              </div>
              
              {/* Full Title */}
              <h4 className="ldr-role">{item.role}</h4>
              
              {/* Description */}
              <p className="ldr-desc">{item.desc}</p>
              
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default LeadershipInnovation;