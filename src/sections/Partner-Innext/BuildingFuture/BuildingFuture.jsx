import { FiShoppingBag, FiSend, FiTrendingUp } from 'react-icons/fi';
import { BsLightbulb } from 'react-icons/bs'; // Bootstrap Icons se lightbulb liya
import './BuildingFuture.css';

const featuresData = [
  {
    icon: <BsLightbulb />, // Updated icon here
    title: "Co-create",
    description: "Collaborate with us to build innovative solutions that solve Real-world business challenges"
  },
  {
    icon: <FiShoppingBag />, 
    title: "Co-sell",
    description: "Leverage our market presence and client relationships to accelerate joint sales success."
  },
  {
    icon: <FiSend />, 
    title: "Co-deliver",
    description: "Combine strengths to deliver impactful solutions and exceptional client outcomes"
  },
  {
    icon: <FiTrendingUp />,
    title: "Grow Together",
    description: "Drive mutual growth through ongoing collaboration and Shared success"
  }
];

const BuildingFuture = () => {
  return (
    <section className="bf-section">
      <div className="bf-container">
        
        {/* Header Section */}
        <div className="bf-header">
          <h2 className="bf-title">BUILDING THE FUTURE. TOGETHER.</h2>
          <p className="bf-subtitle">
            Our partner ecosystem is at the heart of INNEXT. Together, we co-create innovative solutions go to market together, and deliver measurable outcomes for our clients
          </p>
        </div>

        {/* Features Grid */}
        <div className="bf-grid">
          {featuresData.map((feature, index) => (
            <div key={index} className="bf-item">
              <div className="bf-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="bf-item-title">{feature.title}</h3>
              <p className="bf-item-desc">{feature.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default BuildingFuture;