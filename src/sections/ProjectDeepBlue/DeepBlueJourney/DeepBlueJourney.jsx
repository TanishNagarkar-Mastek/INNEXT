import { FiPlayCircle } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import './DeepBlueJourney.css';
import videoThumb from '../../../assets/images/hero-bg.png'; 

const DeepBlueJourney = () => {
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
            <button className="pdb-journey-btn">
              Watch the Story <FiPlayCircle className="pdb-btn-icon" />
            </button>
          </div>
          
          <div className="pdb-journey-video-wrapper">
            <img src={videoThumb} alt="Project Deep Blue Journey" className="pdb-video-thumb" />
            <div className="pdb-video-overlay">
              <button className="pdb-play-button">
                <FaPlay className="pdb-play-icon" />
              </button>
            </div>
            <div className="pdb-video-controls-mock">
              <div className="pdb-progress-bar">
                <div className="pdb-progress-fill"></div>
                <div className="pdb-progress-thumb"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeepBlueJourney;