import React, { useState, useEffect, useRef } from 'react';
import { FiShare2 } from 'react-icons/fi';
import './IpGovernanceHero.css';

const statsData = [
  { end: 150, suffix: "+", label: "Patents Filed" },
  { end: 90, suffix: "+", label: "Patents Granted" },
  { end: 20, suffix: "+", label: "Countries Covered" },
  { end: 100, suffix: "+", label: "Innovations" }
];

const StatCounter = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          let startTime = null;
          const duration = 2000;
          
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3); 
            
            setCount(Math.floor(easeProgress * end));
            
            if (progress < 1) {
              window.requestAnimationFrame(animate);
            }
          };
          window.requestAnimationFrame(animate);
        } else {
          setCount(0);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) observer.unobserve(countRef.current);
    };
  }, [end]);

  return (
    <div className="ipgh-stat-item" ref={countRef}>
      <h3 className="ipgh-stat-num">{count}{suffix}</h3>
      <p className="ipgh-stat-label">{label}</p>
    </div>
  );
};

const IpGovernanceHero = () => {
  return (
    <section className="ipgh-hero-section">
      <div className="ipgh-hero-content-wrapper">
        
        {/* Top Capsule Badge */}
        <div className="ipgh-badge">
          <FiShare2 className="ipgh-badge-icon" />
          <span>IP Governance</span>
        </div>

        {/* Main Headings */}
        <h1 className="ipgh-main-title">
          PROTECT WHAT YOU CREATE.<br />
          <span className="ipgh-title-highlight">MAXIMIZE WHAT IT BECOMES.</span>
        </h1>

        {/* Description */}
        <p className="ipgh-description">
          Our IP governance framework ensures that every idea we create invest in, or deliver is protected, managed and leveraged to ative long-term value.
        </p>

        {/* CTA Button */}
        <div className="ipgh-cta-wrapper">
          <button className="ipgh-hero-btn">
            EXPLORE OUR IP PORTFOLIO <span>→</span>
          </button>
        </div>

      </div>

      {/* Stats Card Strip at the Bottom */}
      <div className="ipgh-stats-strip-container">
        <div className="ipgh-stats-card">
          {statsData.map((stat, index) => (
            <StatCounter 
              key={index} 
              end={stat.end} 
              suffix={stat.suffix} 
              label={stat.label} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IpGovernanceHero;