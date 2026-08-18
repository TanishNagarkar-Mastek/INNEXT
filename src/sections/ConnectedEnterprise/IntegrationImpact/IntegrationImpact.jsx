import React, { useEffect, useRef, useState } from 'react';
import './IntegrationImpact.css';
import videoThumbImg from '../../../assets/images/Connected-Enterprise/video-thumbnail.png';

const listItems = [
  {
    title: "Smart Factory & Connected Ops",
    desc: "Unify Machine, MES, and ERP into a live command center for OEE gains.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  },
  {
    title: "AI & GenAI for Manufacturing",
    desc: "Deploy intelligent co-pilots for planning and quality outcomes.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>
  },
  {
    title: "Future-Aware ERP Modernization",
    desc: "Clean-core architectures to turn upgrades into strategic capability uplifts.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  },
  {
    title: "Supply Chain Resilience",
    desc: "Achieve multi-tier visibility and predictive demand sensing.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71m-4.28 2.83a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
  },
  {
    title: "Sustainability & Scope 3 Data",
    desc: "Embed ESG metrics into workflows for natural compliance.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
  },
  {
    title: "Unified Data Foundation",
    desc: "Harmonize ERP, MES, IoT, and external data sources.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3m0-7v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
  }
];

const IntegrationImpact = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const pausedRef = useRef(false);
  const items = [...listItems, ...listItems];

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const totalItems = listItems.length;
    let currentIndex = 0;

    list.style.transform = "translateY(0px)";

    const interval = setInterval(() => {
      if (pausedRef.current) return;

      const rowHeight = list.children[0]?.offsetHeight || 100;
      currentIndex++;
      
      list.style.transition = "transform .6s ease-in-out";
      list.style.transform = `translateY(-${currentIndex * rowHeight}px)`;

      setActiveIndex(currentIndex % totalItems);

      if (currentIndex === totalItems) {
        setTimeout(() => {
          list.style.transition = "none";
          currentIndex = 0;
          list.style.transform = "translateY(0px)";
        }, 600);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="ii-section">
      <div className="ii-container">
        
        <div className="ii-left-content">
          <h2 className="ii-heading">
            SUPERCHARGE YOUR ERP.<br />
            SIX STRATEGIC CAPABILITIES.
          </h2>
          <div className="ii-animated-line"></div>
          
          <div 
            className="ii-list-wrap"
            onMouseEnter={() => (pausedRef.current = true)}
            onMouseLeave={() => (pausedRef.current = false)}
          >
            <div className="ii-list-box" ref={listRef}>
              {items.map((item, index) => (
                <div 
                  className={`ii-list-item ${index % listItems.length === activeIndex ? 'active' : ''}`} 
                  key={index}
                >
                  <div className="ii-icon-container">
                    {item.icon}
                  </div>
                  <div className="ii-text-content">
                    <h4 className="ii-item-title">{item.title}</h4>
                    <p className="ii-item-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ii-right-content">
          <div className="ii-video-wrapper">
            <img src={videoThumbImg} alt="Connected Enterprise Video" className="ii-video-thumb" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default IntegrationImpact;