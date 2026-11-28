import React from 'react';
import './AmbiListenUseCases.css';
import { FiHeart, FiActivity, FiBriefcase, FiVideo, FiUsers, FiMapPin } from 'react-icons/fi';

const useCasesData = [
  {
    icon: <FiHeart />,
    title: "Primary Care"
  },
  {
    icon: <FiActivity />,
    title: "Specialty Clinics"
  },
  {
    icon: <FiBriefcase />,
    title: "Hospitals"
  },
  {
    icon: <FiVideo />,
    title: "Telehealth"
  },
  {
    icon: <FiUsers />,
    title: "Multi-specialty Practices"
  },
  {
    icon: <FiMapPin />,
    title: "Rural & Community Care"
  }
];

const AmbiListenUseCases = () => {
  return (
    <section className="al-uc-section">
      <div className="al-uc-container">
        
        <div className="al-uc-left">
          <span className="al-uc-kicker">USE CASES</span>
          <h2 className="al-uc-title">Built for Real-World Clinical Work</h2>
          <p className="al-uc-desc">
            Ambilisten.ai adapts to different specialties and care settings — from busy outpatient clinics to complex multi-specialty hospitals.
          </p>
        </div>

        <div className="al-uc-right">
          <div className="al-uc-grid">
            {useCasesData.map((item, index) => (
              <div className="al-uc-card" key={index}>
                <div className="al-uc-icon-wrapper">
                  {item.icon}
                </div>
                <h4 className="al-uc-card-title">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AmbiListenUseCases;