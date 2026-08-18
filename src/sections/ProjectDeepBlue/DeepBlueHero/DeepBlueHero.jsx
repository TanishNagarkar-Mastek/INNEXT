import React, { useRef, useState } from 'react';
import { FiArrowRight, FiAlertTriangle, FiSend, FiCheckCircle } from 'react-icons/fi';
import './DeepBlueHero.css';
import heroVideo from '../../../assets/videos/Deep-blue-bg(2).mp4'; 

const DeepBlueHero = () => {
  const videoRef = useRef(null);
  const [btnState, setBtnState] = useState('idle');

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    const loopDuration = 7; 
    const loopStartTime = Math.max(0, video.duration - loopDuration);

    if (video.currentTime >= video.duration - 0.2) {
      video.currentTime = loopStartTime;
      video.play();
    }
  };

  const handleSonarClick = (e) => {
    e.preventDefault();
    if (btnState !== 'idle') return;

    setBtnState('scanning');
    
    setTimeout(() => {
      setBtnState('glitch');
    }, 1800);

    setTimeout(() => {
      setBtnState('surfacing');
    }, 3200);

    setTimeout(() => {
      setBtnState('emailInput');
    }, 5500);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setBtnState('success');
  };

  return (
    <section className="pdb-hero-container">
      <video 
        ref={videoRef}
        autoPlay 
        muted 
        playsInline 
        onTimeUpdate={handleTimeUpdate}
        className="pdb-hero-video"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="pdb-hero-overlay"></div>
      <div className="pdb-fade-bottom"></div>

      <div className="pdb-hero-content">
        <div className="pdb-overline">
          <span>PROJECT DEEP BLUE</span>
        </div>

        <h1 className="pdb-title">
          <span className="pdb-title-dark">BEYOND THE SURFACE.</span> <br />
          <span className="pdb-title-blue">INNOVATION RUNS DEEP.</span>
        </h1>
        <p className="pdb-subtitle">Season 12. Coming Soon.</p>
        
        <div className="pdb-cta-wrapper">
          {btnState === 'success' ? (
            <div className="pdb-success-msg">
              <FiCheckCircle className="pdb-btn-icon" style={{marginRight: '10px'}} /> 
              YOU'RE ON THE DIVE LIST.
            </div>
          ) : btnState === 'emailInput' ? (
            <form className="pdb-sonar-form" onSubmit={handleEmailSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email to get notified about our next dive." 
                required 
                autoFocus
              />
              <button type="submit" className="pdb-sonar-submit">
                <FiSend />
              </button>
            </form>
          ) : (
            <div className="pdb-sonar-btn-container">
              {btnState === 'idle' && (
                <>
                  <div className="pdb-sonar-ripple"></div>
                  <div className="pdb-sonar-ripple delay"></div>
                </>
              )}
              
              <button 
                className={`pdb-sonar-btn ${btnState !== 'idle' ? 'active-sonar' : ''} ${btnState === 'glitch' ? 'glitch-red' : ''} ${btnState === 'surfacing' ? 'glitch-green' : ''}`}
                onClick={handleSonarClick}
              >
                {btnState === 'scanning' && <div className="pdb-radar-sweep"></div>}
                
                <span className="pdb-btn-text">
                  {btnState === 'idle' && (
                    <>INITIATE DIVE <FiArrowRight className="pdb-btn-icon" /></>
                  )}
                  {btnState === 'scanning' && (
                    <><span className="pulse-dot">◉</span> DIVE INITIATED...</>
                  )}
                  {btnState === 'glitch' && (
                    <><FiAlertTriangle className="pdb-btn-icon" /> WARNING: PRESSURE LIMIT EXCEEDED</>
                  )}
                  {btnState === 'surfacing' && '> RE-SURFACING IN SEPTEMBER'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DeepBlueHero;