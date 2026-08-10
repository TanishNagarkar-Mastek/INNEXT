import { useEffect, useRef, useState } from 'react';
import { FiUsers, FiHeart } from 'react-icons/fi';
import './DeepBlueStats.css';

const stats = [
  {
    icon: <FiUsers />,
    endValue: 6000,
    suffix: "+",
    text: "Students Participated"
  },
  {
    icon: <FiHeart />,
    endValue: 10,
    suffix: "M+",
    text: "Lives Impacted"
  }
];

const useCountUp = (end, duration = 2000, startAnimating = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimating) {
      setCount(0);
      return;
    }

    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, startAnimating]);

  return count;
};

const StatItem = ({ stat, isVisible }) => {
  const count = useCountUp(stat.endValue, 2000, isVisible);

  return (
    <div className="pdb-stat-item">
      <div className="pdb-stat-icon-wrapper">
        <div className="pdb-stat-icon">{stat.icon}</div>
      </div>
      <div className="pdb-stat-content">
        <h2 className="pdb-stat-num">{count}{stat.suffix}</h2>
        <p className="pdb-stat-text">{stat.text}</p>
      </div>
    </div>
  );
};

const DeepBlueStats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pdb-stats-container">
      <div className={`pdb-stats-card ${isVisible ? 'animate-in' : ''}`} ref={sectionRef}>
        {stats.map((stat, index) => (
          <StatItem key={index} stat={stat} isVisible={isVisible} />
        ))}
      </div>

      <div className="pdb-about-text-wrapper">
        <p className="pdb-about-text">
        <strong>Project Deep Blue</strong> is Mastek's flagship hackathon, designed to inspire the next generation of innovators to challenge the status quo and solve real-world problems. Created for beginners, students, and aspiring change-makers, it provides a platform to transform bold ideas into innovative solutions through creativity, collaboration, and technology. Participants are encouraged to think critically, explore fearlessly, and build impactful solutions that create meaningful, lasting change.        </p>
      </div>
    </div>
  );
};

export default DeepBlueStats;