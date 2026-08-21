import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import './OurVenture.css';
import volteoThumbnail from '../../../assets/images/ventures/volteo-video-thumbnail.png';

const OurVenture = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 25, 
    mass: 0.5 
  });

  const line1Op = useTransform(smoothProgress, [0.0, 0.1], [0, 1]);
  const line1Y = useTransform(smoothProgress, [0.0, 0.1], [30, 0]);

  const line2Op = useTransform(smoothProgress, [0.1, 0.2], [0, 1]);
  const line2Y = useTransform(smoothProgress, [0.1, 0.2], [30, 0]);

  const line3Op = useTransform(smoothProgress, [0.2, 0.3], [0, 1]);
  const line3Y = useTransform(smoothProgress, [0.2, 0.3], [30, 0]);

  const textGroupOp = useTransform(smoothProgress, [0.4, 0.55], [1, 0]);
  const textGroupY = useTransform(smoothProgress, [0.4, 0.55], [0, -40]);

  const cardOp = useTransform(smoothProgress, [0.6, 0.8], [0, 1]);
  const cardY = useTransform(smoothProgress, [0.6, 0.8], [60, 0]);

  return (
    <section className="ov-section" ref={containerRef}>
      <div className="ov-sticky-wrapper">
        <div className="ov-container">
          
          <motion.div 
            className="ov-text-layer"
            style={{ opacity: textGroupOp, y: textGroupY }}
          >
            <h2 className="ov-intro-text">
              <motion.div style={{ opacity: line1Op, y: line1Y, paddingBottom: '12px' }}>
                Too early? That’s the point.
              </motion.div>
              <motion.div style={{ opacity: line2Op, y: line2Y, paddingBottom: '12px' }}>
                Backing tomorrow’s big ideas while they’re still called <span className="crazy-text">“crazy.”</span>
              </motion.div>
              <motion.div style={{ opacity: line3Op, y: line3Y }} className="ov-highlight">
                Seed to Series A.
              </motion.div>
            </h2>
          </motion.div>

          <motion.div 
            className="ov-card-layer"
            style={{ opacity: cardOp, y: cardY }}
          >
            <div className="ov-card">
              <div className="ov-left-col">
                <div className="ov-overline">
                  OUR VENTURE <span className="ov-line"></span>
                </div>
                
                <h3 className="ov-card-title">Volteo Edge</h3>
                
                <p className="ov-desc">
                  We invested $1.5M in Volteo Edge to power the future of connected industries with real-time edge intelligence.
                </p>
                
                <p className="ov-desc">
                  Their IoT-first edge computing platform delivers real-time analytics, operational intelligence, and scalable device management.
                </p>

                <ul className="ov-bullets">
                  <li>
                    <FaCheckCircle className="ov-check-icon" />
                    <span>Real-time edge analytics for critical operations</span>
                  </li>
                  <li>
                    <FaCheckCircle className="ov-check-icon" />
                    <span>Secure, scalable and resilient architecture</span>
                  </li>
                  <li>
                    <FaCheckCircle className="ov-check-icon" />
                    <span>Driving efficiency, safety and sustainability</span>
                  </li>
                </ul>

                <button className="ov-btn">
                  Learn More About Volteo Edge <FiArrowRight className="ov-btn-icon" />
                </button>
              </div>

              <div className="ov-right-col">
                <img src={volteoThumbnail} alt="Volteo Edge Video" className="ov-thumbnail" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default OurVenture;