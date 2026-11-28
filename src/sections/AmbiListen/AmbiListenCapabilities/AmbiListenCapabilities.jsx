import React from 'react';
import './AmbiListenCapabilities.css';
import { FiMic, FiCpu, FiFileText, FiGlobe, FiCloud, FiShield } from 'react-icons/fi';

const capabilitiesData = [
  {
    icon: <FiMic />,
    title: "Live Audio Capture",
    desc: "Records the entire visit in the background — no manual input required."
  },
  {
    icon: <FiCpu />,
    title: "AI-Powered Understanding",
    desc: "Comprehends clinical context, including medical terms, history, medications and more."
  },
  {
    icon: <FiFileText />,
    title: "Auto Documentation",
    desc: "Generates structured, EMR-ready notes with summary, diagnosis, and care plan."
  },
  {
    icon: <FiGlobe />,
    title: "Multi-language Support",
    desc: "Works across Indian languages, Arabic and English — including mixed-language speech."
  },
  {
    icon: <FiCloud />,
    title: "EMR Integration",
    desc: "Flexible integration with leading EMRs and clinical systems."
  },
  {
    icon: <FiShield />,
    title: "Security & Compliance",
    desc: "Enterprise-grade security and data privacy (healthcare compliant)."
  }
];

const AmbiListenCapabilities = () => {
  return (
    <section className="al-cap-section">
      <div className="al-cap-container">
        
        <div className="al-cap-header">
          <div className="al-cap-header-left">
            <span className="al-cap-kicker">KEY CAPABILITIES</span>
            <h2 className="al-cap-title">The Power of Ambient AI</h2>
            <p className="al-cap-subtitle">
              More than just transcription — Ambilisten.ai understands context, structures information and delivers a complete, EMR-ready note.
            </p>
          </div>
        </div>

        <div className="al-cap-grid">
          {capabilitiesData.map((item, index) => (
            <div className="al-cap-card" key={index}>
              <div className="al-cap-icon-wrapper">
                {item.icon}
              </div>
              <h4 className="al-cap-card-title">{item.title}</h4>
              <p className="al-cap-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AmbiListenCapabilities;