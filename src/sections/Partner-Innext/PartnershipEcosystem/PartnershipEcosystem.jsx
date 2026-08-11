import { FaUsersCog, FaBrain, FaHandshake } from 'react-icons/fa';
import { FiTarget } from 'react-icons/fi';
import './PartnershipEcosystem.css';

const ecosystemData = [
  {
    icon: <FaUsersCog />,
    title: "180+ Startup Partners",
    description: "A diverse ecosystem of innovative startups across the globe, bringing emerging technologies and fresh perspectives."
  },
  {
    icon: <FaBrain />, // Closest match for the head/niche skills icon
    title: "Niche Skills. Big Impact.",
    description: "We onboarded niche and specialised partners to access unique capabilities and expand Mastek's solutions portfolio."
  },
  {
    icon: <FiTarget />,
    title: "Client Success First",
    description: "Together, we deliver innovative, future-ready solutions that drive business value and long-term success."
  },
  {
    icon: <FaHandshake />,
    title: "Tech Alliances",
    description: "Strong partnerships with hyperscalers and next-gen product companies to stay ahead of the technology curve."
  }
];

const PartnershipEcosystem = () => {
  return (
    <section className="pe-section">
      <div className="pe-container">
        
        {/* Main Header */}
        <h2 className="pe-main-title">OUR PARTNERSHIP ECOSYSTEM</h2>

        {/* 4-Column Card Grid */}
        <div className="pe-grid">
          {ecosystemData.map((item, index) => (
            <div key={index} className="pe-card">
              <div className="pe-icon">
                {item.icon}
              </div>
              <div className="pe-content">
                <h3 className="pe-card-title">{item.title}</h3>
                <p className="pe-card-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default PartnershipEcosystem;