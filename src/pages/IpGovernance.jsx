import { useEffect } from "react";
import Header from "../layout/Header/Header";
import IpGovernanceHero from "../sections/IpGovernance/IpGovernanceHero/IpGovernanceHero";
import IpGovernanceFramework from "../sections/IpGovernance/IpGovernanceFramework/IpGovernanceFramework";
import PartnerCTA from "../sections/Home/PartnerCTA/PartnerCTA";
import IpGovernanceExplore from "../sections/IpGovernance/IpGovernanceExplore/IpGovernanceExplore";
import IpGovernanceSuccessStories from "../sections/IpGovernance/IpGovernanceSuccessStories/IpGovernanceSuccessStories";
import Footer from "../layout/Footer/Footer";

const IpGovernance =()=>{
    useEffect(()=>{
        window.scrollTo(0,0)
         if (window.lenis) {
            window.lenis.scrollTo(0, {
                immediate: true,
      });
    }
    },[]);
    return(

        <>
        <Header />
        <IpGovernanceHero />
        <IpGovernanceFramework />
        <IpGovernanceSuccessStories />
        <IpGovernanceExplore />
        <PartnerCTA />
        <Footer />

        </>
    );
}

export default IpGovernance