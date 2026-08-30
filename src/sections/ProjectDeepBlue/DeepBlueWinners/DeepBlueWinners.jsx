import { useState, useEffect } from 'react';
import './DeepBlueWinners.css';

import win1 from '../../../assets/images/Deep-Blue/Deep-Blue-1.png'; 
import win2 from '../../../assets/images/Deep-Blue/Deep-Blue-2.png'; 
import win3 from '../../../assets/images/Deep-Blue/Deep-Blue-3.png'; 
import win4 from '../../../assets/images/Deep-Blue/Deep-Blue-4.png'; 
import win5 from '../../../assets/images/Deep-Blue/Deep-Blue-5.png';  
import win6 from '../../../assets/images/Deep-Blue/Deep-Blue-6.png';
import win7 from '../../../assets/images/Deep-Blue/Deep-Blue-7.png';
import win8 from '../../../assets/images/Deep-Blue/Deep-Blue-8.png';
import win9 from '../../../assets/images/Deep-Blue/Deep-Blue-9.jpg';

const winnersData = [
  win1,
  win2,
  win3,
  win4,
  win5,
  win6,
  win7,
  win8,
  win9
];

const DeepBlueWinners = () => {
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

  const maxIndex = Math.max(0, winnersData.length - visibleItems);
  const safeIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    if (isHovered || maxIndex === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [maxIndex, isHovered]);

  return (
    <section className="pdb-winners-section">
      <div className="container">
        <h2 className="pdb-winners-heading">Gallery</h2>
        
        <div 
          className="pdb-carousel-wrap"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            className="pdb-carousel-track"
            style={{ 
              transform: `translateX(-${safeIndex * (100 / visibleItems)}%)` 
            }}
          >
            {winnersData.map((imgSrc, index) => (
              <div className="pdb-carousel-slide" key={index}>
                <div className="pdb-carousel-image-container">
                  <img src={imgSrc} alt={`Winner ${index + 1}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {maxIndex > 0 && (
          <div className="pdb-carousel-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                className={`pdb-dot ${safeIndex === idx ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DeepBlueWinners;