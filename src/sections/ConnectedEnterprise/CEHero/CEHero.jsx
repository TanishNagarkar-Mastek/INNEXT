import React from "react";
import "./CEHero.css";
import heroVideo from "../../../assets/videos/CE-bg.mp4";

const CEHero = () => {
  return (
    <section className="ce-hero-container">

      <div className="ce-video-layer">
        <video
          className="ce-bg-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>

      <div className="ce-overlay">
        <div className="ce-hero-content">
          <div className="ce-capsule">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6111A2"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>Connected Enterprise</span>
          </div>

          <h1 className="ce-hero-title">
            <span className="ce-line-one">CONNECT EVERYTHING.</span>
            <span className="ce-line-two">EMPOWER <span className="sub-ce-line">EVERY OUTCOME.</span></span>
          </h1>

          <p className="ce-hero-subtitle">
Connected Enterprise by Mastek brings together systems, data, people and processes to help you operate smarter, faster and future-ready.          </p>

          <div className="ce-hero-buttons">
            <button className="ce-btn-purple">
              EXPLORE CONNECTED ENTERPRISE →
            </button>

            <button className="ce-btn-blue">
              PARTNER WITH INNEXT →
            </button>
          </div>
        </div>
      </div>

      <div className="ce-hero-fade-bottom"></div>
    </section>
  );
};

export default CEHero;