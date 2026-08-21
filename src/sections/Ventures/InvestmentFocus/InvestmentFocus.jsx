import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValueEvent } from 'framer-motion';
import ScrollReveal from '../../../components/animations/ScrollReveal.jsx';
import enterpriseAiBg from "../../../assets/images/ventures/enterprise-ai-bg.png";
import enterpriseAiVideo from "../../../assets/videos/ventures/enterprise-ai-bg.mp4";
import industry4Bg from "../../../assets/images/ventures/industry-4-bg.png";
import industry4Video from "../../../assets/videos/ventures/industry-4-bg(2).mp4";
import cybersecurityBg from "../../../assets/images/ventures/cybersecurity-bg.png";
import cloudDataBg from "../../../assets/images/ventures/cloud-data-bg.png";
import deepTechBg from "../../../assets/images/ventures/deep-tech-bg.png";
import './InvestmentFocus.css';

const focusData = [
  {
    title: "Enterprise AI",
    description: "Intelligent systems that automate, augment, and accelerate enterprise outcomes.",
    bgImage: enterpriseAiBg,
    bgVideo: enterpriseAiVideo,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Industry 4.0",
    description: "Smart factories, connected operations and automation at scale.",
    bgImage: industry4Bg,
    bgVideo: industry4Video,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Cybersecurity",
    description: "Next-gen security for a digital-first and AI-powered world.",
    bgImage: cybersecurityBg,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Cloud & Data Infra",
    description: "Scalable infrastructure and data platforms powering modern enterprises.",
    bgImage: cloudDataBg,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Deep Tech & Frontier",
    description: "Emerging technologies driving exponential possibilities.",
    bgImage: deepTechBg,
    bgPosition: "center",
    bgScale: 1
  }
];

const Card = ({ item, index, total, progress }) => {
  const isLast = index === total - 1;
  const step = 1 / (total - 1);

  const startComeIn = (index - 1) * step;
  const startFly = index * step;
  const endFly = (index + 1) * step;

  const inputPoints = [];
  const xPoints = [];
  const yPoints = [];
  const scalePoints = [];
  const opacityPoints = [];
  const rotatePoints = [];
  const rotateXPoints = [];
  const blurPoints = [];

  if (index > 0) {
    inputPoints.push(startComeIn);
    xPoints.push("0vw");
    yPoints.push("70px");
    scalePoints.push(0.82);
    opacityPoints.push(0.25);
    rotatePoints.push(0);
    rotateXPoints.push(12);
    blurPoints.push(6);
  }

  inputPoints.push(startFly);
  xPoints.push("0vw");
  yPoints.push("0px");
  scalePoints.push(1);
  opacityPoints.push(1);
  rotatePoints.push(0);
  rotateXPoints.push(0);
  blurPoints.push(0);

  if (!isLast) {
    inputPoints.push(endFly);
    xPoints.push("-65vw");
    yPoints.push("-65vh");
    scalePoints.push(0.75);
    opacityPoints.push(0);
    rotatePoints.push(-18);
    rotateXPoints.push(-10);
    blurPoints.push(8);
  }

  const x = useTransform(progress, inputPoints, xPoints);
  const y = useTransform(progress, inputPoints, yPoints);
  const scale = useTransform(progress, inputPoints, scalePoints);
  const opacity = useTransform(progress, inputPoints, opacityPoints);
  const rotate = useTransform(progress, inputPoints, rotatePoints);
  const rotateX = useTransform(progress, inputPoints, rotateXPoints);
  const blurValue = useTransform(progress, inputPoints, blurPoints);
  const filter = useMotionTemplate`blur(${blurValue}px)`;

  return (
    <motion.div
      className="if-card-wrapper"
      style={{ x, y, scale, rotate, rotateX, opacity, filter, zIndex: total - index, transformStyle: "preserve-3d" }}
    >
      <motion.div 
        className="if-card-bg"
        style={{ 
          backgroundImage: item.bgVideo ? "none" : `url(${item.bgImage})`, 
          backgroundPosition: item.bgPosition || "center",
          backgroundSize: "cover",
          scale: item.bgScale || 1
        }}
      >
        {item.bgVideo && (
          <video 
            src={item.bgVideo} 
            autoPlay 
            loop 
            muted 
            playsInline
            className="if-bg-media-video"
            style={{ objectPosition: item.bgPosition || "center" }}
          />
        )}
      </motion.div>

      <div className="if-card-content">
        <div className="if-pagination">
          <span className="if-page-current">0{index + 1}</span>
          <span className="if-page-total"> / 0{total}</span>
        </div>

        <h3 className="if-item-title">{item.title}</h3>
        <div className="if-item-divider"></div>
        <p className="if-item-desc">{item.description}</p>
      </div>
    </motion.div>
  );
};

const InvestmentFocus = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80px", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.6
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      focusData.length - 1,
      Math.max(0, Math.round(latest * (focusData.length - 1)))
    );
    setActiveIndex(idx);
  });

  const handleDotClick = (index) => {
    if (!containerRef.current) return;
    const fraction = index / (focusData.length - 1);
    const containerHeight = containerRef.current.offsetHeight;
    const windowHeight = window.innerHeight;
    const targetY = containerRef.current.offsetTop + fraction * (containerHeight - windowHeight);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section 
      className="if-section" 
      ref={containerRef} 
      style={{ height: `${focusData.length * 100}vh` }}
    >
      <div className="if-sticky-wrapper">
        <div className="if-container">
          
          

          <ScrollReveal delay={0.2} y={40} duration={0.8}>
            <div className="if-deck-container">
              {focusData.map((item, index) => (
                <Card 
                  key={index} 
                  item={item} 
                  index={index} 
                  total={focusData.length} 
                  progress={smoothProgress} 
                />
              ))}
            </div>

            <div className="if-progress-dots">
              {focusData.map((_, index) => (
                <button
                  key={index}
                  className={`if-dot ${index === activeIndex ? "if-dot-active" : ""}`}
                  onClick={() => handleDotClick(index)}
                  aria-label={`Go to ${focusData[index].title}`}
                />
              ))}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default InvestmentFocus;