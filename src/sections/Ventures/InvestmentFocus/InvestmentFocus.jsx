import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValueEvent } from 'framer-motion';
import ScrollReveal from '../../../components/animations/ScrollReveal.jsx';
import enterpriseAiBg from "../../../assets/images/ventures/enterprise-ai-bg.png";
import enterpriseAiVideo from "../../../assets/videos/ventures/enterprise-ai-bg.mp4";
import industry4Bg from "../../../assets/images/ventures/industry-4-bg.png";
import industry4Video from "../../../assets/videos/ventures/industry-4-bg(2).mp4";
import cybersecurityBg from "../../../assets/videos/ventures/cybersecurity-bg.mp4";
import cloudDataBg from "../../../assets/videos/ventures/cloud-data-bg.mp4";
import deepTechBg from "../../../assets/videos/ventures/deep-tech-bg.mp4";
import './InvestmentFocus.css';

const focusData = [
  {
    title: "Enterprise AI",
    question: "Are you building intelligence that transforms how enterprises operate?",
    description:"We’re interested in AI-native solutions that automate decisions, augment work and unlock measurable business value.",
    bgImage: enterpriseAiBg,
    bgVideo: enterpriseAiVideo,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Industry 4.0",
    question:"Do you have a breakthrough solution for the connected industrial world?",
    description: "From smart factories and industrial IoT to edge intelligence and automation, we’re looking for ideas redefining how industries operate.",
    bgImage: industry4Bg,
    bgVideo: industry4Video,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Cybersecurity",
    question:"Are you solving the next generation of digital risk?",
    description: "We seek security innovations that help enterprises anticipate threats, protect critical assets and build digital resilience.",
    bgVideo: cybersecurityBg,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "Cloud & Data Infra",
    question:"Are you creating the foundation for smarter, more agile enterprises?",
    description: "We’re exploring scalable cloud, data and infrastructure solutions that turn enterprise information into intelligence and action.",
    bgVideo: cloudDataBg,
    bgPosition: "center",
    bgScale: 1
  },
  {
    title: "The Next Big Idea",
    question:"Building something else entirely..",
    description: "If your idea challenges convention, creates a new market or has the potential to disrupt an industry, we want to hear about it.",
    bgVideo: deepTechBg,
    bgPosition: "center",
    bgScale: 1
  }
];

const Card = ({ item, index, total, progress }) => {
  const isLast = index === total - 1;
  const step = 1 / (total - 1);

  const startComeIn = Math.max(0, (index - 1) * step);
  const flyPeakStart = Math.max(0, index * step - (step * 0.15)); 
  const startFly = index * step;
  const flyPeakEnd = Math.min(1, index * step + (step * 0.15)); 
  const endFly = Math.min(1, (index + 1) * step);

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
    scalePoints.push(0.85);
    opacityPoints.push(0); 
    rotatePoints.push(0);
    rotateXPoints.push(12);
    blurPoints.push(8);
  }

  inputPoints.push(flyPeakStart);
  xPoints.push("0vw");
  yPoints.push("0px");
  scalePoints.push(1);
  opacityPoints.push(1); 
  rotatePoints.push(0);
  rotateXPoints.push(0);
  blurPoints.push(0);

  if (flyPeakStart !== startFly && flyPeakEnd !== startFly) {
      inputPoints.push(startFly);
      xPoints.push("0vw");
      yPoints.push("0px");
      scalePoints.push(1);
      opacityPoints.push(1);
      rotatePoints.push(0);
      rotateXPoints.push(0);
      blurPoints.push(0);
  }

  inputPoints.push(flyPeakEnd);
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

  const uniqueInputPoints = [];
  const indicesToKeep = [];
  inputPoints.forEach((val, i) => {
      if (i === 0 || val > uniqueInputPoints[uniqueInputPoints.length - 1]) {
          uniqueInputPoints.push(val);
          indicesToKeep.push(i);
      }
  });

  const finalXPoints = indicesToKeep.map(i => xPoints[i]);
  const finalYPoints = indicesToKeep.map(i => yPoints[i]);
  const finalScalePoints = indicesToKeep.map(i => scalePoints[i]);
  const finalOpacityPoints = indicesToKeep.map(i => opacityPoints[i]);
  const finalRotatePoints = indicesToKeep.map(i => rotatePoints[i]);
  const finalRotateXPoints = indicesToKeep.map(i => rotateXPoints[i]);
  const finalBlurPoints = indicesToKeep.map(i => blurPoints[i]);

  const x = useTransform(progress, uniqueInputPoints, finalXPoints);
  const y = useTransform(progress, uniqueInputPoints, finalYPoints);
  const scale = useTransform(progress, uniqueInputPoints, finalScalePoints);
  const opacity = useTransform(progress, uniqueInputPoints, finalOpacityPoints);
  const rotate = useTransform(progress, uniqueInputPoints, finalRotatePoints);
  const rotateX = useTransform(progress, uniqueInputPoints, finalRotateXPoints);
  const blurValue = useTransform(progress, uniqueInputPoints, finalBlurPoints);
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
        <p className="if-item-question">{item.question}</p>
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
    stiffness: 180, 
    damping: 30,    
    mass: 0.8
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