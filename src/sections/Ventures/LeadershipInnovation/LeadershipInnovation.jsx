import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMicrochip, FaChartLine, FaUserTie, FaGlobeAmericas, FaCogs } from 'react-icons/fa';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import './LeadershipInnovation.css';

const leadershipData = [
  {
    abbr: "CTIO",
    role: "Chief Technology & Innovation Officer",
    desc: "Driving technology vision and innovation strategy to build future-ready solutions.",
    icon: <FaMicrochip />
  },
  {
    abbr: "CFO",
    role: "Chief Financial Officer",
    desc: "Ensuring financial stability and strategic growth through responsible stewardship.",
    icon: <FaChartLine />
  },
  {
    abbr: "CEO",
    role: "Chief Executive Officer",
    desc: "Leading with purpose and driving the overall vision, growth, and impact.",
    icon: <FaUserTie />
  },
  {
    abbr: "GEO PRESIDENTS",
    role: "Global & Regional Presidents",
    desc: "Championing regional leadership and driving impactful growth worldwide.",
    icon: <FaGlobeAmericas />
  },
  {
    abbr: "COO",
    role: "Chief Operating Officer",
    desc: "Optimizing operations and driving efficiency to deliver sustainable excellence.",
    icon: <FaCogs />
  }
];

const LeadershipInnovation = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === leadershipData.length - 1 ? 0 : prev + 1));
  }, []);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? leadershipData.length - 1 : prev - 1));
  };

  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        handleNext();
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [isPaused, handleNext]);

  const currentItem = leadershipData[currentIndex];

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 30 : -30,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 30 : -30,
      opacity: 0
    })
  };

  return (
    <section className="ldr-section">
      <div className="ldr-container">
        
       <motion.h2 
          className="ldr-main-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          We don’t just write checks.<br />
          <span className="ldr-highlight">We roll up our sleeves.</span>
        </motion.h2>

        <div className="ldr-overline">OUR INVESTMENT OFFICES</div>

        <div 
          className="ldr-card-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="ldr-card">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="ldr-card-content-wrapper"
              >
                <div className="ldr-card-left">
                  <div className="ldr-icon-box">
                    {currentItem.icon}
                  </div>
                  <div className="ldr-text-content">
                    <h3 className="ldr-role-title">
                      {currentItem.abbr === "GEO PRESIDENTS" ? currentItem.abbr : `${currentItem.abbr}'s Office`}
                    </h3>
                    <p className="ldr-role-desc">{currentItem.desc}</p>
                  </div>
                </div>

                <div className="ldr-card-right">
                  <span className="ldr-page-current">0{currentIndex + 1}</span>
                  <span className="ldr-page-total"> / 0{leadershipData.length}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="ldr-controls">
          <button className="ldr-btn-nav" onClick={handlePrev}>
            <FiArrowLeft />
          </button>
          
          <div className="ldr-dots">
            {leadershipData.map((_, index) => (
              <span 
                key={index} 
                className={`ldr-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
              ></span>
            ))}
          </div>

          <button className="ldr-btn-nav" onClick={handleNext}>
            <FiArrowRight />
          </button>
        </div>
        
      </div>
    </section>
  );
};

export default LeadershipInnovation;