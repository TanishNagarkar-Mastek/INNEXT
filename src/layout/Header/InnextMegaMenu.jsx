import { FiArrowRight, FiCalendar, FiTruck, FiDatabase, FiCode, FiCpu, FiCloud, FiTarget } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import "./InnextMegaMenu.css";
import { Link } from "react-router-dom"; 

import prodIcon from "../../assets/icons/header/products-icon.svg"; 
import connectedIcon from "../../assets/icons/header/connected-icon.svg";
import deepBlueIcon from "../../assets/icons/header/deep-blue-icon.svg"; 
import ipIcon from "../../assets/icons/header/ip-icon.svg";
import venturesIcon from "../../assets/icons/header/ventures-icon.svg"; 

import leftBg from "../../assets/icons/header/mega-menu-bg.png"; 
import innextLogo from "../../assets/images/INNEXT-Title (3).png";

const exploreLinks = [
  { icon: connectedIcon, title: "Connected Enterprise Services", link: "/connected-enterprise" },
  { icon: deepBlueIcon, title: "Project Deep Blue", link: "/project-deep-blue" },
  { icon: ipIcon, title: "IP & Patents", link: "/ip-governance" },
  { icon: venturesIcon, title: "Ventures", link: "/ventures" },
];

const PRODUCTS_PAGE = "/products-born-in-innext";

const productCategories = [
  { icon: <FiCpu />, tone: "purple", title: "AI led productivity platform", desc: "Accelerate productivity with AI-powered platforms, copilots and intelligent automation.", link: `${PRODUCTS_PAGE}#ai-sdlc` },
  { icon: <FiCloud />, tone: "blue", title: "Service as a software", desc: "Flexible, scalable digital services delivered as software for faster outcomes.", link: `${PRODUCTS_PAGE}#saas` },
  { icon: <FiTarget />, tone: "purple", title: "Domain specific solutions", desc: "Industry-focused solutions designed to solve unique business challenges and drive measurable impact.", link: `${PRODUCTS_PAGE}#connected-enterprise` },
];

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
    <div className="mega-menu-wrapper" data-lenis-prevent="true">
      <div className="mega-menu-container">
        <div className="mega-left" style={{ backgroundImage: `url(${leftBg})` }}>
          <div className="mega-left-content">
            <img src={innextLogo} alt="INNEXT" className="mega-brand-logo" />
            <h3 className="mega-brand-sub">Enterprise Innovation Ecosystem</h3>
            <p className="mega-desc">
              Where We <span>INNOVATE</span> The <span>NEXT</span> Generation Of Transformative Solutions For Enterprises.
            </p>

            <h4 className="mega-explore-head">Explore more</h4>
            <div className="mega-explore-list">
              {exploreLinks.map((link, idx) => (
                <Link to={link.link} className="mega-explore-item" key={idx}>
                  <span className="mega-explore-icon">
                    <img src={link.icon} alt="" />
                  </span>
                  <span className="mega-explore-title">{link.title}</span>
                  <FiArrowRight className="mega-explore-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mega-right">
          <Link to={PRODUCTS_PAGE} className="mega-born-link">
            <img src={prodIcon} alt="" className="mega-born-icon" />
            <span>Products born in INNEXT</span>
            <FiArrowRight />
            <span className="mega-born-line"></span>
          </Link>

          <div className="mega-top-grid">
            {productCategories.map((cat, idx) => (
              <Link to={cat.link} className="mega-top-card" key={idx}>
                <div className={`mega-top-icon tone-${cat.tone}`}>{cat.icon}</div>
                <h4 className="card-title">{cat.title}</h4>
                <p className="card-desc">{cat.desc}</p>
                <FiArrowRight className="card-arrow" />
              </Link>
            ))}
          </div>

          <div className="mega-divider"></div>

          <h4 className="mega-featured-head">Featured products</h4>

          <div className="mega-mid-grid">
            {midFeatures.map((feat, idx) => (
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
            <HiOutlineSparkles className="mega-cta-spark" />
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