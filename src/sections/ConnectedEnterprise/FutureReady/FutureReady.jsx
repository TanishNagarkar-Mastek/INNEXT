import React from 'react';
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./FutureReady.css";

// Need only 3 images now
import dataSilosImg from "../../../assets/images/Connected-Enterprise/dataSilosImg.png";
import ecosystemsImg from "../../../assets/images/Connected-Enterprise/ecosystemsImg.png";
import automateImg from "../../../assets/images/Connected-Enterprise/automateImg.png";

// Imported icon for Card 2
import ecosystemsIcon from "../../../assets/icons/help/enterprise.svg";

const futureReadyItems = [
  {
    title: "INDUSTRY 4.0 AT SCALE",
    desc: "Scaling connected factory technologies globally with a strict focus on quality and throughput.",
    image: dataSilosImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="fr-card-icon">
        <circle cx="18" cy="5" r="3"></circle>
        <circle cx="6" cy="12" r="3"></circle>
        <circle cx="18" cy="19" r="3"></circle>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
      </svg>
    ),
    link: "#",
  },
  {
    title: "DATA FABRIC RESET",
    desc: "Building a unified data fabric to connect shop-floor telemetry directly to decision engines.",
    image: ecosystemsImg,
    icon: <img src={ecosystemsIcon} alt="Connect Ecosystems" className="fr-card-icon" />,
    link: "#",
  },
  {
    title: "INDUSTRIALIZED AI",
    desc: "Scaling AI from POCs to production-ready, enterprise-wide intelligent workflows.",
    image: automateImg,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="fr-card-icon">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    ),
    link: "#",
  }
];

const FutureReady = () => {
  return (
    <section className="fr-section">
      <div className="fr-container">
        <h2 className="fr-heading">
          THREE CATALYSTS FOR THE CONNECTED ENTERPRISE
        </h2>

        <div className="fr-cards">
          {futureReadyItems.map((item, index) => (
            <Link to={item.link} className="fr-card" key={index}>
              <div
                className="fr-bg"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              ></div>
              <div className="fr-overlay"></div>

              <div className="fr-content">
                {item.icon}
                
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="fr-explore">
                  <span>EXPLORE</span>
                  <FiArrowRight />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureReady;