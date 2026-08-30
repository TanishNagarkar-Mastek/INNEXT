import React, { useState } from 'react';
import { FiPlayCircle } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import thumbnail from '../../../assets/images/Deep-Blue/Deep-Blue-thumbnail.png';
import './DeepBlueJourney.css';

const DeepBlueJourney = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "2Gv5jEFAL_Y";

  return (
    <section className="pdb-journey-section">
      <div className="container">
        <div className="pdb-journey-card">
          <div className="pdb-journey-content">
            <span className="pdb-journey-overline">OUR JOURNEY</span>
            <h2 className="pdb-journey-title">Dive in. Discover more.</h2>
            <p className="pdb-journey-desc">
              Watch how Project Deep Blue inspires young innovators to think beyond boundaries and create solutions that shape a better future.
            </p>
            <button className="pdb-journey-btn" onClick={() => setIsPlaying(true)}>
              Watch the Story <FiPlayCircle className="pdb-btn-icon" />
            </button>
          </div>
          
          <div className="pdb-journey-video-wrapper">
            {isPlaying ? (
              <iframe 
                className="pdb-youtube-iframe"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                title="Project Deep Blue Journey"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <>
                <img 
                  src={thumbnail} 
                  alt="Project Deep Blue Journey" 
                  className="pdb-video-thumb" 
                />
                <div className="pdb-video-overlay" onClick={() => setIsPlaying(true)}>
                  <button className="pdb-play-button">
                    <FaPlay className="pdb-play-icon" />
                  </button>
                </div>
                
               
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeepBlueJourney;