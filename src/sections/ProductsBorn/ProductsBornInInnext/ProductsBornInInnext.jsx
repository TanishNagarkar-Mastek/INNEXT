import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FiArrowRight, FiCode, FiCloud, FiShoppingCart, FiMic, FiSettings } from 'react-icons/fi';
import { LuShieldCheck, LuCloudCog, LuUsers } from 'react-icons/lu';
import './ProductsBornInInnext.css';

import aiSdlcNewBg from '../../../assets/images/Products-Pg/aiSdlcNewBg-3.png'; 
import bgSaas from '../../../assets/images/Products-Pg/saas-bg-2.png';
import bgConnected from '../../../assets/images/Products-Pg/bgConnected-1.png';

const SECTIONS = [
  {
    id: "01",
    anchor: "ai-sdlc",
    preTitle: "AI-led productivity platforms",
    title: (H) => <>Accelerate <H>Software Development</H> using AI.</>,
    desc: "Intelligent tools and accelerators that infuse AI across the software development lifecycle — from resolution to delivery.",
    bg: aiSdlcNewBg,
    accent: "purple",
    variant: "rows",
    offerings: [
      { icon: <FiCode />, name: 'AI in SDLC', sub: 'Drive efficiency and faster delivery across the software development lifecycle.', links: [
        { name: 'LightHouse.AI', link: '#' }, { name: 'Agent framework', link: '#' } ] },
      { icon: <LuShieldCheck />, name: 'Quality Assurance:', sub: 'From quality engineering and test automation.', links: [
        { name: 'QualityOne.AI', link: '#' } ] },
      { icon: <FiCloud />, name: 'Managed services:', sub: 'From ticket resolution to root-cause automation.', links: [
        { name: 'Resolution.AI', link: '#' }, { name: 'Response.AI', link: '#' } ] }
    ]
  },
  {
    id: "02",
    anchor: "saas",
    preTitle: "Service as a Software",
    title: (H) => <>Transform <H>Services</H><br /> into Intelligent <br /><H> Software Experiences.</H></>,
    desc: "Cloud-native, secure and scalable SaaS solutions that empower your business to evolve and grow — effortlessly.",
    bg: bgSaas,
    accent: "blue",
    variant: "rows",
    offerings: [
      { icon: <LuCloudCog />, name: 'CRM transformation', sub: 'Replace legacy Microsoft Dynamics with Mastek AI-Native CRM' },
      { icon: <FiShoppingCart />, name: 'Procure-to-Pay transformation', sub: 'Replace legacy SAP Ariba with AI-Native Procurement Platform: Intelligent Account Payable' },
      { icon: <LuUsers />, name: 'AI-recruitment transformation', sub: 'Replace legacy ATS with AI-Native hiring solutions: Talent Genius and RISE: PMS' }
    ]
  },
  {
    id: "03",
    anchor: "connected-enterprise",
    preTitle: "Domain specific solutions",
    title: (H) => <><H>Connect</H>  People, Processes and Systems for <H>Real-time Impact.</H> </>,
    desc: "Unify systems, data, people and processes to drive intelligent decisions and future-ready enterprises.",
    bg: bgConnected,
    accent: "lavender",
    variant: "cards",
    offerings: [
      { icon: <FiMic />, name: 'Voice-based AI', links: [
        { name: 'Ambilisten.AI', link: '/Ambilisten' }, { name: 'Talent Genius', link: '#' }, { name: 'Contact Center', link: '#' } ] },
      { icon: <FiSettings />, name: 'ERP extensions', links: [
        { name: 'Enterprise Workforce Scheduler (EWS)', link: 'https://www.mastek.com/products/platforms-and-innovation/enterprise-workforce-scheduler/' },
        { name: 'Warehouse Management 360 (WH360)', link: 'https://www.mastek.com/products/platforms-and-innovation/warehouse360/' } ] }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.05
    }
  }
};

const tileVariants = {
  hidden: { 
    opacity: 0, 
    y: 20, 
    scale: 0.95,
    filter: "blur(4px)"
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    filter: "blur(0px)",
    transition: { 
      type: "spring", 
      stiffness: 120, 
      damping: 20, 
      mass: 0.8 
    }
  }
};

const SectionItem = ({ data }) => {
  const sectionRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const rawHeaderY = useTransform(sectionScroll, [0.15, 0.5, 0.85], [120, 0, -120]);
  const rawHeaderOpacity = useTransform(sectionScroll, [0.15, 0.35, 0.65, 0.85], [0, 1, 1, 0]);
  const headerY = useSpring(rawHeaderY, { stiffness: 90, damping: 22 });
  const headerOpacity = useSpring(rawHeaderOpacity, { stiffness: 90, damping: 22 });

  const rawCardY = useTransform(sectionScroll, [0.15, 0.5, 0.85], [180, 0, -180]);
  const rawCardScale = useTransform(sectionScroll, [0.15, 0.5, 0.85], [0.92, 1, 0.92]);
  const rawCardOpacity = useTransform(sectionScroll, [0.15, 0.35, 0.65, 0.85], [0, 1, 1, 0]);
  const cardY = useSpring(rawCardY, { stiffness: 85, damping: 22 });
  const cardScale = useSpring(rawCardScale, { stiffness: 85, damping: 22 });
  const cardOpacity = useSpring(rawCardOpacity, { stiffness: 85, damping: 22 });

  const rawBgY = useTransform(sectionScroll, [0.15, 0.85], ["-15%", "15%"]);
  const bgY = useSpring(rawBgY, { stiffness: 80, damping: 24 });

  const dotOpacity = useTransform(sectionScroll, [0.2, 0.4], [0, 1]);
  const dotScale = useTransform(sectionScroll, [0.2, 0.4], [0.5, 1]);
  const connectLineScale = useTransform(sectionScroll, [0.3, 0.5], [0, 1]);
  const highlightOpacity = useTransform(sectionScroll, [0.35, 0.55], [0, 1]);

  return (
    <div className="pb-section-pin-spacer" id={data.anchor} ref={sectionRef}>
      <div className="pb-section-sticky-wrapper">
        
        <motion.div className="pb-timeline-node" style={{ y: headerY, opacity: headerOpacity }}>
          <div className="pb-dot-wrapper">
            <div className="pb-dot-inactive"></div>
            <motion.div className={`pb-halo-dot halo-${data.accent}`} style={{ opacity: dotOpacity, scale: dotScale }}>
                <div className="pb-halo-core"></div>
            </motion.div>
            <motion.div className={`pb-connect-line cl-${data.accent}`} style={{ scaleX: connectLineScale }}/>
          </div>
        </motion.div>

        <motion.div 
          className="pb-section-header" 
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <span className={`pb-header-num txt-${data.accent}`}>{data.id}</span>
          <span className="pb-header-divider">/</span>
          <span className="pb-header-text">{data.preTitle}</span>
        </motion.div>

        <motion.div 
          className="pb-new-banner-card" 
          style={{ 
            y: cardY,
            scale: cardScale,
            opacity: cardOpacity
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div 
            className={`pb-new-card-bg ${isHovered ? 'bg-blurred' : ''}`} 
            style={{ 
              backgroundImage: `url(${data.bg})`,
              y: bgY
            }}
          />
          
          <div className="pb-new-card-left">
            <h2 className="pb-new-card-title">
              {data.title(({ children }) => (
                <span className="pb-highlight-box">
                  <span className="pb-highlight-base" style={{ color: '#FFFFFF' }}>{children}</span>
                  <motion.span 
                    className={`pb-highlight-overlay hl-${data.accent}`} 
                    style={{ opacity: highlightOpacity }}
                  >
                    {children}
                  </motion.span>
                </span>
              ))}
            </h2>
            <p className="pb-new-card-desc">{data.desc}</p>
          </div>

          <div className="pb-new-card-right">
            <motion.div 
              className={`pb-right-hover-overlay ov-${data.variant} ${isHovered ? 'active' : ''}`}
              variants={containerVariants}
              initial="hidden"
              animate={isHovered ? "visible" : "hidden"}
            >
              {data.offerings.map((item, index) => (
                <motion.div
                  className={`pb-offering-${data.variant} tile-${data.accent}`}
                  key={index}
                  variants={tileVariants}
                  whileHover={{ scale: 1.03, y: -3, boxShadow: "0 10px 25px rgba(0,0,0,0.4)" }}
                >
                  <span className="pb-offering-icon">{item.icon}</span>
                  {item.sub && (
                    <div className="pb-offering-text">
                      <h4 className="pb-tile-name">{item.name}</h4>
                      <p className="pb-tile-sub">{item.sub}</p>
                    </div>
                  )}
                  {data.variant === "cards" && <h4 className="pb-tile-name">{item.name}</h4>}
                  {item.links && (
                    <ul className="pb-offering-links">
                      {item.links.map((l) => (
                        <li key={l.name}>
                          <a href={l.link !== '#' ? l.link : undefined}>
                            {l.name}{data.variant === "rows" && <FiArrowRight />}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

const ProductsBornInInnext = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothLine = useSpring(scrollYProgress, {
    stiffness: 80, damping: 25, mass: 1
  });

  const dynamicLineColor = useTransform(
    smoothLine,
    [0, 0.45, 0.9], 
    ["#943CDC", "#38BDF8", "#8B5CF6"] 
  );

  return (
    <section className="pb-scroll-layout" ref={containerRef}>
      <div className="pb-layout-container">
        <div className="pb-timeline-sidebar">
          <div className="pb-line-track">
            <motion.div 
              className="pb-line-fill" 
              style={{ scaleY: smoothLine, transformOrigin: "top", backgroundColor: dynamicLineColor }} 
            />
          </div>
        </div>
        <div className="pb-content-area">
          {SECTIONS.map((sec, i) => (
            <SectionItem key={i} data={sec} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsBornInInnext;