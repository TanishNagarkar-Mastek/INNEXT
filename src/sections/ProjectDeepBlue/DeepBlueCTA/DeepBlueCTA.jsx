import { FiArrowRight } from 'react-icons/fi';
import partnerbg from "../../../assets/images/partner-bg.png"
import './DeepBlueCTA.css';

const DeepBlueCTA = () => {
  return (
    <section className="pdb-cta-section">
      <div className="container">
        <div className="pdb-cta-banner">
          <div className="pdb-cta-text-content">
            <h2 className="pdb-cta-title">Ready to make an impact?</h2>
            <p className="pdb-cta-desc">
              Be part of a legacy of innovation and create solutions that change the world.
            </p>
          </div>
          <div className="pdb-cta-action">
            <div className="pdb-cta-button">
              Comming Soon  {/*<FiArrowRight className="pdb-cta-btn-icon" /> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeepBlueCTA;