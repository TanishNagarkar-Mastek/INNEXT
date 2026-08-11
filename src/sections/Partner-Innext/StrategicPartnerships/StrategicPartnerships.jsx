import { FiTarget } from 'react-icons/fi';
import { FaHandshake, FaUsersCog } from 'react-icons/fa';
import './StrategicPartnerships.css';

const partnershipData = [
  {
    icon: <FiTarget />,
    title: "Sell To",
    description: "We collaborate to target and win new opportunities together."
  },
  {
    icon: <FaHandshake />,
    title: "Sell With",
    description: "We combine our strengths to create compelling solutions and win together."
  },
  {
    icon: <FaUsersCog />,
    title: "Sell Through",
    description: "We empower our partners to leverage Mastek's solutions and capabilities to serve their customers."
  }
];

const StrategicPartnerships = () => {
  return (
    <section className="sp-section">
      <div className="sp-container">
        
        {/* Header */}
        <div className="sp-header">
          <h2 className="sp-title">STRATEGIC JOINT GO-TO-MARKET PARTNERSHIPS</h2>
          <p className="sp-subtitle">
            We engage with partners across the value chain to maximize reach and impact.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="sp-grid">
          {partnershipData.map((item, index) => (
            <div key={index} className="sp-item">
              <div className="sp-icon-wrapper">
                {item.icon}
              </div>
              <h3 className="sp-item-title">{item.title}</h3>
              <p className="sp-item-desc">{item.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default StrategicPartnerships;