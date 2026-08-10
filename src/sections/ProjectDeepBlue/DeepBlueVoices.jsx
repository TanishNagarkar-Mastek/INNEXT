import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './DeepBlueVoices.css';

const voicesData = [
  {
    quote: "Project Deep Blue is where curiosity meets opportunity and ideas become impact.",
    name: "Innovation Lead",
    role: "Mastek",
    img: "https://i.pravatar.cc/150?img=47"
  },
  {
    quote: "It challenges you to think differently and collaborate beyond boundaries.",
    name: "Program Participant",
    role: "Deep Blue Season 11",
    img: "https://i.pravatar.cc/150?img=11"
  },
  {
    quote: "The energy, the ideas, the passion - Deep Blue is what drives our future.",
    name: "Business Sponsor",
    role: "Mastek",
    img: "https://i.pravatar.cc/150?img=60"
  },
  {
    quote: "An incredible platform that turns raw talent into enterprise-ready innovators.",
    name: "Tech Mentor",
    role: "Industry Expert",
    img: "https://i.pravatar.cc/150?img=33"
  },
  {
    quote: "Building solutions for real-world problems was the highlight of my college journey.",
    name: "Winning Team Lead",
    role: "Deep Blue Season 10",
    img: "https://i.pravatar.cc/150?img=12"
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

                    <div className="pdb-voice-author">
                      <img src={item.img} alt={item.name} className="pdb-author-img" />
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