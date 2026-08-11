import { FiBookOpen, FiUsers, FiSliders, FiFileText, FiTrendingUp, FiBriefcase } from 'react-icons/fi';
import './IpGovernanceFramework.css';

const ipGovernanceData = [
  {
    icon: <FiBookOpen />,
    title: "Research and Development",
    description: "Investing in cutting-edge research to discover new technologies and improve existing ones."
  },
  {
    icon: <FiUsers />,
    title: "Collaborative Innovation",
    description: "Partnering with industry leaders, academic institutions, and startups to foster a culture of innovation."
  },
  {
    icon: <FiSliders />,
    title: "Agile Methodologies",
    description: "Implementing agile practices to quickly adapt to changes and deliver innovative solutions efficiently."
  },
  {
    icon: <FiFileText />,
    title: "Identifying and Protecting IP",
    description: "Systematically identifying valuable IP and securing it through patents, trademarks, and copyrights."
  },
  {
    icon: <FiTrendingUp />,
    title: "Leveraging IP Assets",
    description: "Using our IP assets to create competitive differentiation and drive business growth."
  },
  {
    icon: <FiBriefcase />,
    title: "Collaborative IP Management",
    description: "Engaging in co-patenting and partnerships to enhance innovation and share risks and rewards."
  }
];

const IpGovernanceFramework = () => {
  return (
    <section className="ipg-section">
      <div className="ipg-container">
        
        {/* Header Section */}
        <div className="ipg-header">
          <h2 className="ipg-title">OUR IP GOVERNANCE FRAMEWORK</h2>
        </div>

        {/* 3-Column Features Grid */}
        <div className="ipg-grid">
          {ipGovernanceData.map((item, index) => (
            <div key={index} className="ipg-item">
              <div className="ipg-icon-wrapper">
                {item.icon}
              </div>
              <h3 className="ipg-item-title">{item.title}</h3>
              <p className="ipg-item-desc">{item.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default IpGovernanceFramework;