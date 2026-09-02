import { FiArrowRight, FiCalendar, FiTruck, FiDatabase, FiCode } from "react-icons/fi";
import "./InnextMegaMenu.css";
import { Link } from "react-router-dom"; 

import prodIcon from "../../assets/icons/header/products-icon.svg"; 
import connectedIcon from "../../assets/icons/header/connected-icon.svg";
import deepBlueIcon from "../../assets/icons/header/deep-blue-icon.svg"; 
import ipIcon from "../../assets/icons/header/ip-icon.svg";
import venturesIcon from "../../assets/icons/header/ventures-icon.svg"; 

import leftBg from "../../assets/icons/header/mega-menu-bg.png"; 
import innextLogo from "../../assets/images/INNEXT-Title (3).png";

const topLinks = [
  { icon: prodIcon, title: "Products Born in INNEXT", desc: "Innovative products built for impact across industries.", link: "/products-born-in-innext" },
  { icon: connectedIcon, title: "Connected Enterprise Services", desc: "Innovative products built for impact across industries.", link: "/connected-enterprise" },
  { icon: deepBlueIcon, title: "Project Deep Blue", desc: "Solve real world business problems with AI-powered solutions.", link: "/project-deep-blue" },
  { icon: ipIcon, title: "IP & Patents", desc: "Protect, manage and maximise your intellectual property.", link: "/ip-governance" },
  { icon: venturesIcon, title: "Ventures", desc: "Invest in ideas that shape tomorrow.", link: "/ventures" },
];

// 🟢 FIX: Replaced with our 4 specific offerings & React Icons
const midFeatures = [
  { 
    icon: <FiCalendar />, 
    title: "Enterprise Workforce Scheduler", 
    desc: "Workforce scheduling and time-tracking solution.", 
    link: "https://www.mastek.com/products/platforms-and-innovation/enterprise-workforce-scheduler/", 
    gradient: "purple" 
  },
  { 
    icon: <FiTruck />, 
    title: "Warehouse Management 360", 
    desc: "Mobile-first solution for warehouse inventory operations.", 
    link: "https://www.mastek.com/products/platforms-and-innovation/warehouse360/", 
    gradient: "purple" 
  },
  { 
    icon: <FiDatabase />, 
    title: "Lightbeam", 
    desc: "Optimize Data Cloud Costs for Snowflake & Databricks.", 
    link: "https://web.lightbeamdatacloud.com/", 
    gradient: "blue" 
  },
  { 
    icon: <FiCode />, 
    title: "SQLNext.AI", 
    desc: "Transform natural language into optimized SQL queries.", 
    link: "https://sqlnextai.com/", 
    gradient: "blue" 
  },
];

export default function InnextMegaMenu() {
  return (
    <div className="mega-menu-wrapper">
      <div className="mega-menu-container">
        <div className="mega-left" style={{ backgroundImage: `url(${leftBg})` }}>
          <div className="mega-left-content">
            <img src={innextLogo} alt="INNEXT" className="mega-brand-logo" />
            <h3 className="mega-brand-sub">Enterprise Innovation Ecosystem</h3>
            <p className="mega-desc">
              Where We <span>INNOVATE</span> The <span>NEXT</span> Generation Of Transformative Solutions For Enterprises.
            </p>
            
            <Link to="/products-born-in-innext" className="mega-explore-btn">
              EXPLORE INNEXT <FiArrowRight />
            </Link>

          </div>
        </div>

        <div className="mega-right">
          <div className="mega-top-grid">
            {topLinks.map((link, idx) => (
              <Link to={link.link} className="mega-top-card" key={idx}>
                <div className="mega-top-icon">
                  <img src={link.icon} alt={link.title} />
                </div>
                <h4 className="card-title">{link.title}</h4>
                <p className="card-desc">{link.desc}</p>
                <FiArrowRight className="card-arrow" />
              </Link>
            ))}
          </div>

          <div className="mega-divider"></div>

          <div className="mega-mid-grid">
            {midFeatures.map((feat, idx) => (
              // 🟢 FIX: Used standard <a> tag with target="_self" for external URLs
              <a href={feat.link} target="_self" className="mega-mid-card" key={idx}>
                <div className={`mega-mid-icon-wrap ${feat.gradient === "blue" ? "icon-blue" : "icon-purple"}`}>
                  <div className="mega-mid-react-icon">
                    {feat.icon}
                  </div>
                </div>
                <div className="mega-mid-text">
                  <h4 className="feat-title">{feat.title}</h4>
                  <p className="feat-desc">{feat.desc}</p>
                </div>
                <FiArrowRight className="mid-arrow" />
              </a>
            ))}
          </div>

          <div className="mega-cta-banner">
            <div className="mega-cta-text">
              <h4>Explore partnership with INNEXT?</h4>
              <p>Let’s co-create the future of your enterprise.</p>
            </div>
            
            <Link to="/partner-with-innext" className="mega-cta-btn">
              <span>PARTNER WITH INNEXT</span> <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}