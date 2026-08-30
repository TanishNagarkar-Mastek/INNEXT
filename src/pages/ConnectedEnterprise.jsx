import React from 'react';
import { useEffect } from 'react';
import './ConnectedEnterprise.css';
import Header from '../layout/Header/Header.jsx';
import PageTransition from '../layout/PageTransition/PageTransition.jsx';
import CEHero from '../sections/ConnectedEnterprise/CEHero/CEHero.jsx';
import Askbar from '../sections/Home/AskBar/AskBar.jsx';
import ConnectionFlow from '../sections/ConnectedEnterprise/ConnectionFlow/ConnectionFlow.jsx';
import FutureReady from '../sections/ConnectedEnterprise/FutureReady/FutureReady.jsx';
import IntegrationImpact from '../sections/ConnectedEnterprise/IntegrationImpact/IntegrationImpact.jsx';
import IDCWhitepaperCTA from '../sections/ConnectedEnterprise/IDCWhitepaperCTA/IDCWhitepaperCTA.jsx';
import OutcomesSection from '../sections/ConnectedEnterprise/OutcomesSection/OutcomesSection.jsx';
import ImpactStories from '../sections/ConnectedEnterprise/ImpactStories/ImpactStories.jsx';
import CEPartners from '../sections/ConnectedEnterprise/CEPartners/CEPartners.jsx';
import ResourceDownloadCTA from '../sections/ConnectedEnterprise/ResourceDownloadCTA/ResourceDownloadCTA.jsx';
import Footer from '../layout/Footer/Footer.jsx';


const ConnectedEnterprise = () => {
  useEffect(()=>{
        window.scrollTo(0,0)
         if (window.lenis) {
            window.lenis.scrollTo(0, {
                immediate: true,
      });
    }
    },[]);
  return (
    <>
  
      <Header />
      <div className="ce-hero-section">
        <CEHero />
        <div className="ce-askbar-container">
         
        <Askbar showCategories={false} />
        </div>
      </div>
      <FutureReady />
      <IntegrationImpact />
      <IDCWhitepaperCTA />
      <OutcomesSection />
      <ImpactStories />
      <CEPartners />
      <ResourceDownloadCTA />
      <Footer />
    </>
  );
};

export default ConnectedEnterprise;