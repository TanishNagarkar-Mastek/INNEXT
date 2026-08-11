import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './IpGovernanceSuccessStories.css';
import imgDataAnalytics from '../../../assets/images/Ip-Governance/imgDataAnalytics.png'; 
import imgSupplyChain from '../../../assets/images/Ip-Governance/imgSupplyChain.png'; 


const storiesData = [
  {
    id: "01",
    imgSource: imgDataAnalytics,
    title: "Predicting Bill Defaulters Using Data Analytics",
    description: "A leading utility service provider needed to manage bill payments from a vast customer base and identify potential defaulters early. The team at Mastek developed a predictive model to analyse customer data, identify defaulting patterns, and predict customers likely to default on upcoming bill payments.",
    link: "#"
  },
  {
    id: "02",
    
    imgSource: imgSupplyChain, 
    title: "Automated System for Supply Chain and Logistics Management",
    description: "In collaboration with a leading manufacturing company based in middle east, we developed an automated system for supply chain and logistics management in warehouses.",
    link: "#"
  }
];

const IpGovernanceSuccessStories = () => {
  return (
    <section className="ipgss-section">
      <div className="ipgss-container">
        
        {/* Main Title */}
        <h2 className="ipgss-main-title">SUCCESS STORIES</h2>
        
        {/* Cards Grid */}
        <div className="ipgss-grid">
          {storiesData.map((story, index) => (
            <div key={index} className="ipgss-card">
              
              {/* Image Area */}
              <div className="ipgss-img-wrapper">
                <img src={story.imgSource} alt={story.title} className="ipgss-img" />
              </div>
              
              {/* Content Area */}
              <div className="ipgss-content">
                
                {/* Header: Number + Title */}
                <div className="ipgss-header">
                  <span className="ipgss-number">{story.id}</span>
                  <h3 className="ipgss-card-title">{story.title}</h3>
                </div>
                
                {/* Description */}
                <p className="ipgss-desc">{story.description}</p>
                
              </div>
              
              {/* Next Link at Bottom Right */}
              <a href={story.link} className="ipgss-next-link">
                NEXT <FiArrowRight className="ipgss-next-icon" />
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default IpGovernanceSuccessStories;