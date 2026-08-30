import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './DeepBlueVoices.css';

const voicesData = [
  {
    quote: "Building autonomous systems under actual enterprise constraints pushed us beyond typical academic projects. It’s an unmatched crucible for tech talent.",
    name: "Tanish Nagarkar",
    role: "Deep Blue Season 10 - 2nd Runner Up"
  },
  {
    quote: "Project Deep Blue gave our engineering ideas a direct path to real-world deployment. The mentorship from Mastek leaders changed how we approach complex problem-solving.",
    name: "Parth Prabhat Patil",
    role: "Deep Blue Season 8 Participant"
  },
  {
    quote: "Deep Blue bridges the gap between campus innovation and enterprise requirements. The passion and caliber we see from these student engineers are phenomenal.",
    name: "Mastek Innovation Lead",
    role: "Project Deep Blue Mentor"
  },
  {
    quote: "Working on live problem statements with industry veterans taught us architecture scaling and agile execution that college classrooms rarely cover.",
    name: "Paras Patil",
    role: "Deep Blue Season 8 Participant"
  },
  {
    quote: "An incredible ecosystem that spots raw engineering potential early and nurtures it into industry-ready solution architects.",
    name: "Enterprise Technology Sponsor",
    role: "Mastek Leadership"
  }
];

const DeepBlueVoices = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(3);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setVisibleItems(1);
      } else if (window.innerWidth <= 1024) {
        setVisibleItems(2);
      } else {
        setVisibleItems(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, voicesData.length - visibleItems);
  const safeIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    if (isHovered || maxIndex === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [maxIndex, isHovered]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="pdb-voices-section">
      <div className="container">
        <div className="pdb-voices-header">
          <h2 className="pdb-voices-heading">Voices from the Deep</h2>
        </div>

        <div 
          className="pdb-voices-carousel-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button className="pdb-nav-btn left" onClick={prevSlide}>
            <FiChevronLeft />
          </button>

          <div className="pdb-voices-track-container">
            <div 
              className="pdb-voices-track"
              style={{ 
                transform: `translateX(-${safeIndex * (100 / visibleItems)}%)` 
              }}
            >
              {voicesData.map((item, index) => (
                <div className="pdb-voices-slide" key={index}>
                  <div className="pdb-voice-card">
                    
                    <div className="pdb-voice-content-row">
                      <div className="pdb-quote-mark">“</div>
                      <p className="pdb-voice-text">{item.quote}</p>
                    </div>

                    {/* 🟢 Image removed completely, only author text info remains */}
                    <div className="pdb-voice-author">
                      <div className="pdb-author-info">
                        <h4>{item.name}</h4>
                        <p>{item.role}</p>
                      </div>
                    </div>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="pdb-nav-btn right" onClick={nextSlide}>
            <FiChevronRight />
          </button>
        </div>

        {maxIndex > 0 && (
          <div className="pdb-voices-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                className={`pdb-voice-dot ${safeIndex === idx ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DeepBlueVoices;