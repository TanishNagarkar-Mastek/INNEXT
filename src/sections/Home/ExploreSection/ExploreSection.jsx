import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiTool,
  FiUsers,
  FiFileText,
  FiBriefcase,
  FiArrowRight,
  FiTrendingUp,
  FiMessageSquare,
  FiTarget,
  FiCheckCircle,
  FiBox,
  FiMic,
  FiSearch,
  FiHeadphones,
  FiCpu,
  FiActivity,
  FiCalendar,
  FiTruck,
  FiDatabase,
  FiCode
} from "react-icons/fi";

import "./ExploreSection.css";

const exploreItems = [
  {
    icon: <FiUsers />,
    title: "CRM",
    subtitle: "AI-Powered Sales Platform",
    link: "#"
  },
  {
    icon: <FiFileText />,
    title: "IAP",
    subtitle: "Intelligent Account Payables",
    link: "#"
  },
  {
    icon: <FiTrendingUp />,
    title: "Rise",
    subtitle: "Smart Performance Management",
    link: "#"
  },
  {
    icon: <FiTool />,
    title: "Resolution.AI",
    subtitle: "Accelerate Incident Resolution",
    link: "#"
  },
  {
    icon: <FiMessageSquare />,
    title: "Response.AI",
    subtitle: "Automate First Response",
    link: "#"
  },
  {
    icon: <FiTarget />,
    title: "Lighthouse.AI",
    subtitle: "AI Value Across the SDLC",
    link: "#"
  },
  {
    icon: <FiBriefcase />,
    title: "Talent Genius",
    subtitle: "AI-Powered Recruitment",
    link: "#"
  },
  {
    icon: <FiCheckCircle />,
    title: "QualityOne.AI",
    subtitle: "Test Automation Efficiency",
    link: "#"
  },
  {
    icon: <FiBox />,
    title: "Delivery Hub",
    subtitle: "AI-Powered Delivery Knowledge Hub",
    link: "#"
  },
  {
    icon: <FiMic />,
    title: "AmbiListen.ai",
    subtitle: "Automate Clinical Documentation",
    link: "/Ambilisten"
  },
  {
    icon: <FiSearch />,
    title: "PartsIQ.ai",
    subtitle: "Intelligent Parts Sourcing",
    link: "#"
  },
  {
    icon: <FiHeadphones />,
    title: "Contact Center",
    subtitle: "AI-Powered Contact Center",
    link: "#"
  },
  {
    icon: <FiCpu />,
    title: "Agent Framework",
    subtitle: "Low-Code AI Agent Platform",
    link: "#"
  },
  {
    icon: <FiActivity />,
    title: "PlantPulse",
    subtitle: "Connected Plant Operations",
    link: "#"
  },
  {
    icon: <FiCalendar />,
    title: "EWS",
    subtitle: "Enterprise Workforce Scheduler",
    link: "https://www.mastek.com/products/platforms-and-innovation/enterprise-workforce-scheduler/"
  },
  {
    icon: <FiTruck />,
    title: "WH360",
    subtitle: "Mobile-First Warehouse Management",
    link: "https://www.mastek.com/products/platforms-and-innovation/warehouse360/"
  },
  {
    icon: <FiDatabase />,
    title: "Lightbeam",
    subtitle: "Optimize Data Cloud Costs",
    link: "https://web.lightbeamdatacloud.com/"
  },
  {
    icon: <FiCode />,
    title: "SQLNext.AI",
    subtitle: "AI Powered SQL Queries",
    link: "https://sqlnextai.com/"
  }
];

function ExploreSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const pausedRef = useRef(false);
  
  // Array is duplicated to create the infinite scroll illusion
  const items = [...exploreItems, ...exploreItems]; 

  useEffect(() => {
  const list = listRef.current;
  if (!list || list.dataset.marqueeActive === "true") return; // stops a second interval from stacking on hot-reload
  list.dataset.marqueeActive = "true";

  const totalItems = exploreItems.length;
  let currentIndex = 0;
  // measure the real rendered row height instead of trusting a hardcoded constant
  const rowHeight = list.children[0]?.getBoundingClientRect().height || 82;

  list.style.transform = "translateY(0px)";

  const interval = setInterval(() => {
    if (pausedRef.current) return;

    currentIndex++;
    list.style.transition = "transform .6s ease-in-out";
    list.style.transform = `translateY(-${currentIndex * rowHeight}px)`;

    setActiveIndex(currentIndex % totalItems);

    if (currentIndex >= totalItems) {
      setTimeout(() => {
        list.style.transition = "none";
        currentIndex = 0;
        list.style.transform = "translateY(0px)";
      }, 600);
    }
  }, 2500);

  return () => {
    clearInterval(interval);
    list.dataset.marqueeActive = "false";
  };
}, []);
  return (
    <section className="section" id="explore">
      <div className="container explore">
        <div className="explore-left">
          <h2>EXPLORE INNEXT</h2>
          <div className="explore-rule"></div>
          <p>
            Industry-focused solutions powered by AI and innovation.
          </p>
          
          <Link to="/products-born-in-innext" className="view-all">
            EXPLORE ALL SOLUTIONS <FiArrowRight className="view-all-arrow" />
          </Link>
        </div>

        <div
          className="explore-list-wrap"
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
        >
          <div className="explore-list" ref={listRef}>
            {items.map((item, index) => (
              <a
                href={item.link !== '#' ? item.link : undefined}
                
                target="_self"
                rel={item.link !== '#' ? "noopener noreferrer" : undefined}
                key={index}
                
                className={`explore-row ${
                  index % exploreItems.length === activeIndex ? "active" : ""
                }`}
              >
                <div className="explore-icon">{item.icon}</div>
                <div className="explore-content">
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </div>
                <div className="explore-arrow">
                  <FiArrowRight />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExploreSection;