import { FiCpu, FiPieChart, FiSettings, FiBriefcase, FiArrowRight } from 'react-icons/fi'; 
import { TbNetwork } from 'react-icons/tb'; 
import './TechFocusAreas.css';
import AINative from "../../../assets/images/PartnerInnext/AINative.png";
import IoT from "../../../assets/images/PartnerInnext/IoT.png";
import Data from "../../../assets/images/PartnerInnext/Data.png";
import DigitalEngineering from "../../../assets/images/PartnerInnext/DigitalEngineering.png";
import NicheOfferings from "../../../assets/images/PartnerInnext/NicheOfferings.png";

const techData = [
  {
    icon: <FiCpu />,
    title: "AI Native",
    description: "Building intelligent, autonomous solutions powered by AI, ML and GenAI",
    bgImage: `url(${AINative})` 
  },
  {
    icon: <TbNetwork />,
    title: "IoT",
    description: "Connecting devices, people and system to create smart, data-driven experiences.",
    bgImage: `url(${IoT})`
  },
  {
    icon: <FiPieChart />,
    title: "Data",
    description: "Unlocking the power of data with modern platforms, analyses and insights.",
    bgImage: `url(${Data})`
  },
  {
    icon: <FiSettings />,
    title: "Digital Engineering",
    description: "Engineering next-gen digital products and platforms with speed and quality.",
    bgImage: `url(${DigitalEngineering})`
  },
  {
    icon: <FiBriefcase />,
    title: "Niche Offerings",
    description: "Adapt faster, innovate continuously and stay ahead of change.",
    bgImage: `url(${NicheOfferings})`
  }
];

const TechFocusAreas = () => {
  return (
    <section className="tfa-section">
      <div className="tfa-container">
        
        {/* Section Header */}
        <h2 className="tfa-main-title">TECHNOLOGY FOCUS AREAS</h2>

        {/* 5-Column Grid */}
        <div className="tfa-grid">
          {techData.map((item, index) => (
            <div key={index} className="tfa-card">
              
              {/* Background Image Layer */}
              <div 
                className="tfa-card-bg" 
                style={{ backgroundImage: item.bgImage }}
              ></div>
              
              {/* Gradient / Dark Overlay Layer */}
              <div className="tfa-card-overlay"></div>

              {/* Content Layer */}
              <div className="tfa-card-content">
                <div className="tfa-icon-wrapper">
                  {item.icon}
                </div>
                <h3 className="tfa-card-title">{item.title}</h3>
                <p className="tfa-card-desc">{item.description}</p>
                
                {/* EXPLORE Button (Hidden by default, shown on hover) */}
                <div className="tfa-explore-btn">
                  EXPLORE <FiArrowRight className="tfa-explore-icon" />
                </div>
              </div>

            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default TechFocusAreas;