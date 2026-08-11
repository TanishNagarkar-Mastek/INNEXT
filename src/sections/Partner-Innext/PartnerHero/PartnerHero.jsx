import React, { useState, useEffect, useRef } from 'react';
import { FiShare2 } from 'react-icons/fi';
import './PartnerHero.css';

// Data ko thoda update kiya hai taaki number aur '+' sign alag alag handle ho sakein
const statsData = [
  { end: 180, suffix: "+", label: "Startup Partners" },
  { end: 25, suffix: "+", label: "Countries" },
  { end: 50, suffix: "+", label: "Co-created Solutions" },
  { end: 100, suffix: "+", label: "Active Engagements" }
];

// Naya Counter Component jo Scroll aur Animation handle karega
const StatCounter = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          // Jab screen par aaye toh 0 se end tak count karo (Duration: 2000ms = 2 seconds)
          let startTime = null;
          const duration = 2000;
          
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            // Ease-out effect taaki end mein thoda slow aur smooth hoke ruke
            const easeProgress = 1 - Math.pow(1 - progress, 3); 
            
            setCount(Math.floor(easeProgress * end));
            
            if (progress < 1) {
              window.requestAnimationFrame(animate);
            }
          };
          window.requestAnimationFrame(animate);
        } else {
          // Jab screen se bahar jaye toh wapas 0 kar do 
          // (Taaki wapas aane par firse animate ho)
          setCount(0);
        }
      },
      { threshold: 0.5 } // 50% card jab screen par dikhega tab trigger hoga
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) observer.unobserve(countRef.current);
    };
  }, [end]);

  return (
    <div className="partner-stat-item" ref={countRef}>
      <h3 className="partner-stat-num">{count}{suffix}</h3>
      <p className="partner-stat-label">{label}</p>
    </div>
  );
};

const PartnerHero = () => {
  return (
    <section className="partner-hero-section">
      <div className="partner-hero-content-wrapper">
        
        {/* Top Tag / Badge */}
        <div className="partner-badge">
          <FiShare2 className="partner-badge-icon" />
          <span>Partner with INNEXT</span>
        </div>

        {/* Main Headings */}
        <h1 className="partner-main-title">
          INNOVATE TOGETHER. <br />
          <span className="partner-title-highlight">TRANSFORM TOGETHER.</span>
        </h1>

        {/* Description */}
        <p className="partner-description">
          INNEXT brings innovation and ecosystem together. We collaborate with visionary partners to co-create, co-sell, and deliver next-gen solutions that drive real impact.
        </p>

        {/* CTA Button */}
        <div className="partner-cta-wrapper">
          <button className="partner-hero-btn">
            PARTNER WITH INNEXT <span>→</span>
          </button>
        </div>

      </div>

      {/* Stats Card Strip at the Bottom */}
      <div className="partner-stats-strip-container">
        <div className="partner-stats-card">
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

export default PartnerHero;