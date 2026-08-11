import { useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './DeepBlueHero.css';
import heroVideo from '../../../assets/videos/Deep-blue-bg(2).mp4'; 

const DeepBlueHero = () => {
  const videoRef = useRef(null);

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
        {/* Capsule Badge Style matching Connected Enterprise reference */}
        <div className="pdb-overline">
          <span>PROJECT DEEP BLUE</span>
        </div>

        <h1 className="pdb-title">
          <span className="pdb-title-dark">BEYOND THE SURFACE.</span> <br />
          <span className="pdb-title-blue">INNOVATION RUNS DEEP.</span>
        </h1>
        <p className="pdb-subtitle">Season 12. Coming Soon.</p>
        
        <div className="pdb-cta-wrapper">
          <a href="#apply" className="pdb-cta-btn">
            Apply Now <FiArrowRight className="pdb-btn-icon" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default DeepBlueHero;