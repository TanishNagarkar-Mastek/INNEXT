import React from 'react';
import './AmbiListenDemo.css';
import { FiPlay } from 'react-icons/fi';
import demoBg from '../../../assets/images/Ambilisten/Ambilisten-demo-bg.png';
import demoVideo from '../../../assets/videos/ambilisten-demo-compressed.mp4';

const AmbiListenDemo = () => {
  return (
    <section 
      className="al-demo-section" 
      style={{ backgroundImage: `url(${demoBg})` }}
    >
      <div className="al-demo-container">
        
        <div className="al-demo-video-col">
          <div className="al-demo-video-wrapper">
            <video 
              controls 
              className="al-demo-video"
              preload="metadata"
            >
              <source src={demoVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        <div className="al-demo-text-col">
          <span className="al-demo-kicker">SEE IT IN ACTION</span>
          
          <h2 className="al-demo-title">
            From Conversation to<br />Complete Clinical Note
          </h2>
          
          <p className="al-demo-desc">
            Watch how Ambilisten.ai listens, understands and creates an EMR-ready note — in real time.
          </p>
          
          <button className="al-demo-btn">
            <FiPlay className="al-demo-play-icon" />
            Watch Demo Video
          </button>
        </div>

      </div>
    </section>
  );
};

export default AmbiListenDemo;