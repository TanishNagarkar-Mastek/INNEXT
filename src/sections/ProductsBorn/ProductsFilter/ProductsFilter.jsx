import React, { useState, useMemo, useRef, useEffect } from 'react';
import { FiArrowRight, FiSearch, FiFilter, FiX, FiChevronDown, FiCheck } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import './ProductsFilter.css';

const ASSET_DATA = [
  { id: 1, name: 'CRM', subName: 'AI-Powered Sales Platform', industries: ['Cross-industry'], functions: ['Sales'], tech: 'AI / Generative AI', desc: 'Manages the complete sales lifecycle with real-time tracking and AI-powered sales enablement.', link: '#' },
  { id: 2, name: 'IAP', subName: 'Intelligent Account Payables', industries: ['Cross-industry'], functions: ['Finance'], tech: 'AI / Generative AI', desc: 'AI document processing for accounts payable and other document-heavy processes.', link: '#' },
  { id: 3, name: 'Rise', subName: 'Smart Performance Management', industries: ['Cross-industry', 'Talent & Recruitment'], functions: ['HR'], tech: 'Cloud & SaaS', desc: 'Simplified performance-management platform with AI insights and goal-setting capabilities.', link: '#' },
  { id: 4, name: 'Resolution.AI', subName: 'Accelerate Incident Resolution', industries: ['Cross-industry'], functions: ['Managed Services', 'Incident Resolution'], tech: 'AI / Generative AI', desc: 'Provides AI-generated recommendations for resolving incidents.', link: '#' },
  { id: 5, name: 'Response.AI', subName: 'Automate First Response', industries: ['Cross-industry'], functions: ['Managed Services', 'Customer Support'], tech: 'AI / Generative AI', desc: 'Generates initial acknowledgements and personalized first responses.', link: '#' },
  { id: 6, name: 'Lighthouse.AI', subName: 'AI Value Across the SDLC', industries: ['Cross-industry', 'Software Development'], functions: ['SDLC', 'Delivery'], tech: 'Data & Analytics', desc: 'Structured approach for discovering, identifying and tracking AI-led value across the SDLC.', link: '#' },
  { id: 7, name: 'Talent Genius', subName: 'AI-Powered Recruitment', industries: ['Cross-industry', 'Talent & Recruitment'], functions: ['HR'], tech: 'AI / Generative AI', desc: 'AI-infused hiring solution combining an AI avatar, assisted screening and scorecard generation.', link: '#' },
  { id: 8, name: 'QualityOne.AI', subName: 'Test Automation Efficiency', industries: ['Cross-industry'], functions: ['Testing'], tech: 'Automation', desc: 'Live AI-led quality-engineering solution with validated efficiency tracking.', link: '#' },
  { id: 9, name: 'Delivery Hub', subName: 'AI-Powered Delivery Knowledge Hub', industries: ['Cross-industry'], functions: ['Delivery'], tech: 'AI / Generative AI', desc: 'Centralized AI platform that makes Oracle project documents semantically searchable.', link: '#' },
  { id: 10, name: 'AmbiListen.ai', subName: 'Automate Clinical Documentation', industries: ['Healthcare'], functions: ['Documentation'], tech: 'Voice & Ambient AI', desc: 'Uses ambient AI to capture doctor-patient conversations with diarization and transcription.', link: '/Ambilisten' },
  { id: 11, name: 'PartsIQ.ai', subName: 'Intelligent Parts Sourcing', industries: ['Manufacturing'], functions: ['Supply Chain', 'Sourcing'], tech: 'AI / Generative AI', desc: 'AI platform supporting parts sourcing from multi-vendor search through RFQ closure.', link: '#' },
  { id: 12, name: 'Contact Center', subName: 'AI-Powered Contact Center', industries: ['Cross-industry'], functions: ['Contact Center'], tech: 'Voice & Ambient AI', desc: 'Combines Mastek AI Voice with Salesforce and enterprise systems for a 360° customer view.', link: '#' },
  { id: 13, name: 'Agent Framework', subName: 'Low-Code AI Agent Platform', industries: ['Cross-industry'], functions: ['SDLC', 'Delivery'], tech: 'AI / Generative AI', desc: 'Low-code platform for building single-agent, multi-agent and AI workflow solutions.', link: '#' },
  { id: 14, name: 'PlantPulse', subName: 'Connected Plant Operations', industries: ['Manufacturing'], functions: ['Industry Ops'], tech: 'Cloud & SaaS', desc: 'Modular platform providing real-time visibility across plant, dispatch and customer operations.', link: '#' },
  { id: 15, name: 'EWS', subName: 'Enterprise Workforce Scheduler', industries: ['Cross-industry'], functions: ['HR'], tech: 'Cloud & SaaS', desc: 'Workforce scheduling and time-tracking solution pre-integrated with Oracle and SAP.', link: 'https://www.mastek.com/products/platforms-and-innovation/enterprise-workforce-scheduler/' },
  { id: 16, name: 'WH360', subName: 'Mobile-First Warehouse Management', industries: ['Manufacturing'], functions: ['Industry Ops'], tech: 'Automation', desc: 'Mobility solution for executing warehouse inventory operations at the point of activity.', link: 'https://www.mastek.com/products/platforms-and-innovation/warehouse360/' },
  { id: 17, name: 'Lightbeam', subName: 'Optimize Data Cloud Costs', industries: ['Cross-industry'], functions: ['Finance'], tech: 'Data & Analytics', desc: 'FinOps and workload-optimization solution for Snowflake and Databricks.', link: 'https://web.lightbeamdatacloud.com/' },
  { id: 18, name: 'SQLNext.AI', subName: 'AI Powered SQL Queries', industries: ['Cross-industry'], functions: ['SDLC', 'Delivery'], tech: 'AI / Generative AI', desc: 'Transform natural language into optimized SQL queries instantly.', link: 'https://sqlnextai.com/' }
];

const CustomDropdown = ({ options, value, onChange, labelPrefix }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0, maxHeight: 260 });
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  const toggleOpen = () => {
    if (!isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom - 16; // 16px breathing room from screen edge
      setCoords({
        top: rect.bottom + 6,
        left: rect.left,
        width: rect.width,
        maxHeight: Math.max(120, Math.min(260, spaceBelow)) // never taller than available space, never below 120px
      });
    }
    setIsOpen(prev => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(event.target) &&
        triggerRef.current && !triggerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const closeOnScrollOrResize = (event) => {
      if (dropdownRef.current && dropdownRef.current.contains(event.target)) return;
      setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', closeOnScrollOrResize, true);
    window.addEventListener('resize', closeOnScrollOrResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', closeOnScrollOrResize, true);
      window.removeEventListener('resize', closeOnScrollOrResize);
    };
  }, []);

  return (
    <div className="pf-custom-dropdown">
      <div
        ref={triggerRef}
        className={`pf-dropdown-trigger ${isOpen ? 'active' : ''}`}
        onClick={toggleOpen}
      >
        <span>{value === 'All' ? `${labelPrefix}: All` : value}</span>
        <FiChevronDown className={`pf-dropdown-icon ${isOpen ? 'open' : ''}`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="pf-dropdown-menu-container"
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: coords.width,
              maxHeight: coords.maxHeight,
              overflow: 'hidden'
            }}
          >
            <ul
            className="pf-dropdown-list"
            data-lenis-prevent
            style={{
                maxHeight: coords.maxHeight,
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                WebkitOverflowScrolling: 'touch',
                margin: 0,
                boxSizing: 'border-box'
            }}
            >
              {options.map((opt) => (
                <li
                  key={opt}
                  className={`pf-dropdown-item ${value === opt ? 'selected' : ''}`}
                  onClick={() => { onChange(opt); setIsOpen(false); }}
                >
                  <span>{opt === 'All' ? `${labelPrefix}: All` : opt}</span>
                  {value === opt && <FiCheck className="pf-check-icon" />}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default function ProductsFilter() {
  const [industry, setIndustry] = useState('All');
  const [func, setFunction] = useState('All');
  const [tech, setTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Added .localeCompare for perfect A-Z alphabetical sorting
  const industries = useMemo(() => {
    const set = new Set();
    ASSET_DATA.forEach(item => item.industries.forEach(ind => set.add(ind.trim())));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  const functions = useMemo(() => {
    const set = new Set();
    ASSET_DATA.forEach(item => item.functions.forEach(fn => set.add(fn.trim())));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  const technologies = useMemo(() => {
    const set = new Set(ASSET_DATA.map(item => item.tech));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filteredData = useMemo(() => {
    return ASSET_DATA.filter(item => {
      const matchIndustry = industry === 'All' || item.industries.includes(industry);
      const matchFunc = func === 'All' || item.functions.includes(func);
      const matchTech = tech === 'All' || item.tech === tech;
      const search = searchQuery.toLowerCase().trim();
      const matchSearch =
        !search ||
        item.name.toLowerCase().includes(search) ||
        item.subName.toLowerCase().includes(search) ||
        item.desc.toLowerCase().includes(search) ||
        item.industries.some(i => i.toLowerCase().includes(search)) ||
        item.functions.some(f => f.toLowerCase().includes(search));

      return matchIndustry && matchFunc && matchTech && matchSearch;
    });
  }, [industry, func, tech, searchQuery]);

  const clearFilters = () => {
    setIndustry('All');
    setFunction('All');
    setTech('All');
    setSearchQuery('');
  };

  const hasActiveFilters = industry !== 'All' || func !== 'All' || tech !== 'All' || searchQuery !== '';

  return (
    <section className="pf-section">
      <div className="pf-container">
        
        <div className="pf-header">
          <h2 className="pf-title">Still haven't found the right use case?<br /> Try a manual search instead. <br /></h2>
          <p className="pf-subtitle">
            Discover enterprise-ready products from INNEXT, organized by industry, function, and technology.
          </p>
        </div>

        <div className="pf-filter-bar">
          <div className="pf-search-box">
            <FiSearch className="pf-search-icon" />
            <input
              type="text"
              placeholder="Search by asset name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="pf-dropdowns">
            <CustomDropdown 
              options={industries} 
              value={industry} 
              onChange={setIndustry} 
              labelPrefix="Industry" 
            />
            <CustomDropdown 
              options={functions} 
              value={func} 
              onChange={setFunction} 
              labelPrefix="Function" 
            />
            <CustomDropdown 
              options={technologies} 
              value={tech} 
              onChange={setTech} 
              labelPrefix="Technology" 
            />

            {hasActiveFilters && (
              <button className="pf-clear-btn" onClick={clearFilters}>
                <FiX /> Clear
              </button>
            )}
          </div>
        </div>

        <div className="pf-results-wrapper">
          
          <div className="pf-results-meta">
            <span className="pf-results-count">
              Showing <strong>{filteredData.length}</strong> of <strong>{ASSET_DATA.length}</strong> products
            </span>
          </div>

          {filteredData.length > 0 ? (
            <div className="pf-data-grid">
              
              <div className="pf-grid-header">
                <div className="pf-header-cell pf-header-name">PRODUCT</div>
                <div className="pf-header-cell pf-header-industry">INDUSTRY</div>
                <div className="pf-header-cell pf-header-function">CAPABILITY</div>
                <div className="pf-header-cell pf-header-desc">OVERVIEW</div>
                <div className="pf-header-cell pf-header-action">DISCOVER</div>
            </div>

              <AnimatePresence mode="popLayout">
                {filteredData.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="pf-grid-row"
                    key={item.id}
                  >
                    <div className="pf-cell pf-cell-name">
                      <h4>{item.name}</h4>
                      <span>{item.subName}</span>
                    </div>

                    <div className="pf-cell pf-cell-industry">
                      <div className="pf-badges-group">
                        {item.industries.map((ind, idx) => (
                          <span key={idx} className="pf-badge pf-badge-industry">{ind}</span>
                        ))}
                      </div>
                    </div>

                    <div className="pf-cell pf-cell-function">
                      <div className="pf-badges-group">
                        {item.functions.map((fn, idx) => (
                          <span key={idx} className="pf-badge pf-badge-function">{fn}</span>
                        ))}
                      </div>
                    </div>

                    <div className="pf-cell pf-cell-desc">
                      <p>{item.desc}</p>
                    </div>

                    <div className="pf-cell pf-cell-action">
                      <a
                        href={item.link !== '#' ? item.link : undefined}
                        target="_self"
                        rel="noopener noreferrer"
                        className="pf-explore-btn"
                      >
                        Discover <FiArrowRight className="pf-arrow-icon" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="pf-no-results">
              <FiFilter className="pf-no-results-icon" />
              <h3>No solutions found</h3>
              <p>We couldn't find any products matching your selected criteria. Try adjusting your filters or search term.</p>
              <button onClick={clearFilters} className="pf-reset-btn">Reset Filters</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}