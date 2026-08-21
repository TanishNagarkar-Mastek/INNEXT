import React, { useState, useEffect, useRef } from 'react';
import './VenturesStats.css';

// Naya data reference image ke hisaab se
const statsData = [
  { end: 25, prefix: "", suffix: "+", label: "Investments" },
  { end: 15, prefix: "", suffix: "+", label: "Countries" },
  { end: 25, prefix: "$", suffix: "M+", label: "Capital Deployed" },
  // Last wale stat mein number nahi hai, sirf text hai. Isko alag handle karenge.
  { isTextOnly: true, mainText: "Building", label: "Future-Ready Companies" } 
];

const StatCounter = ({ end, prefix, suffix, label, isTextOnly, mainText }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    // Agar sirf text hai (jaise "Building"), toh animation skip karo
    if (isTextOnly) return; 

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          let startTime = null;
          const duration = 2000; // 2 seconds animation
          
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            // Smooth ease-out effect
            const easeProgress = 1 - Math.pow(1 - progress, 3); 
            
            setCount(Math.floor(easeProgress * end));
            
            if (progress < 1) {
              window.requestAnimationFrame(animate);
            }
          };
          window.requestAnimationFrame(animate);
        } else {
          // Reset when out of view so it animates again next time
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
  }, [end, isTextOnly]);

  return (
    <div className="vs-stat-item" ref={countRef}>
      {isTextOnly ? (
        <h3 className="vs-stat-num text-only-blue">{mainText}</h3>
      ) : (
        <h3 className="vs-stat-num">
          {prefix}{count}{suffix}
        </h3>
      )}
      <p className="vs-stat-label">{label}</p>
    </div>
  );
};

const VenturesStats = () => {
  return (
    <section className="vs-section">
      <div className="vs-container">
        
        {/* Semi-transparent Glass/Gradient Strip */}
        <div className="vs-stats-card">
          {statsData.map((stat, index) => (
            <StatCounter 
              key={index} 
              end={stat.end} 
              prefix={stat.prefix}
              suffix={stat.suffix} 
              label={stat.label} 
              isTextOnly={stat.isTextOnly}
              mainText={stat.mainText}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default VenturesStats;