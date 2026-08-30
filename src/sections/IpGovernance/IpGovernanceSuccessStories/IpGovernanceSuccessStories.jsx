import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import './IpGovernanceSuccessStories.css';
import imgDataAnalytics from '../../../assets/images/Ip-Governance/imgDataAnalytics.png'; 
import imgSupplyChain from '../../../assets/images/Ip-Governance/imgSupplyChain.png'; 
import cardBgShine from '../../../assets/images/Ip-Governance/cardBgShine.png';

const storiesData = [
  {
    id: "01",
    imgSource: imgDataAnalytics,
    title: "Predicting Bill Defaulters Using Data Analytics",
    description: "A leading utility service provider needed to manage bill payments from a vast customer base and identify potential defaulters early. The team at Mastek developed a predictive model to analiyse customer data, identify defaulting patterns, and predict customers likely to default on upcoming bill payments.",
    subtext: "This lead to the following results:",
    results: [
      { label: "Accuracy:", text: "Achieved a substantial increase in accuracy of predicting defaulters." },
      { label: "Early Detection:", text: "Identified potential defaulters before the due date." },
      { label: "Reduced Default:", text: "Decreased the number defaulters al span of six months." }
    ]
  },
  {
    id: "02",
    imgSource: imgSupplyChain, 
    title: "Automated System for Supply Chain and Logistics Management",
    description: "Developed an automated supply chain and warehouse logistics system for a leading Middle Eastern manufacturer.",
    subtext: "This project involved:",
    results: [
      { label: "IoT & AI:", text: "Automated inventory tracking, order processing, and shipment scheduling." },
      { label: "Real-Time Analytics:", text: "Optimized warehouse operations and significantly reduced downtime." },
      { label: "Enhanced Efficiency:", text: "Lowered operational costs and drastically reduced manual errors." },
      { label: "Satisfaction:", text: "Co-patented innovation led to long-term partnership success." }
    ]
  }
];

const IpGovernanceSuccessStories = () => {
  return (
    <section className="ipgss-section">
      <div className="ipgss-container">
        <h2 className="ipgss-main-title">SUCCESS STORIES</h2>
        
        <div className="ipgss-grid">
          {storiesData.map((story, index) => (
            <div key={index} className="ipgss-card">
              <div className="ipgss-card-inner">
                
                <div className="ipgss-card-front">
                  <div className="ipgss-img-wrapper">
                    <img src={story.imgSource} alt={story.title} className="ipgss-img" />
                  </div>
                  
                  <div className="ipgss-card-layout">
                    <div className="ipgss-card-left">
                      <span className="ipgss-number">{story.id}</span>
                    </div>
                    <div className="ipgss-card-right">
                      <h3 className="ipgss-card-title">{story.title}</h3>
                      <p className="ipgss-card-desc">{story.description}</p>
                    </div>
                  </div>

                 
                </div>

                <div 
                  className="ipgss-card-back" 
                  style={{ backgroundImage: `url(${cardBgShine})` }}
                >
                  <div className="ipgss-card-layout">
                    <div className="ipgss-card-left">
                      <span className="ipgss-number">{story.id}</span>
                    </div>
                    <div className="ipgss-card-right">
                      <h3 className="ipgss-card-title">{story.title}</h3>
                      <p className="ipgss-card-desc">{story.description}</p>
                      <p className="ipgss-card-subtext">{story.subtext}</p>
                      <ul className="ipgss-list">
                        {story.results.map((r, i) => (
                          <li key={i}>
                            <FaCheckCircle className="ipgss-check-icon" />
                            <div className="ipgss-list-text">
                              <span className="ipgss-list-label">{r.label} </span>
                              <span className="ipgss-list-desc">{r.text}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IpGovernanceSuccessStories;