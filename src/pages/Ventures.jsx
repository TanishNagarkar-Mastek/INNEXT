import { useEffect } from "react";
import Header from "../layout/Header/Header";
import VenturesHero from "../sections/Ventures/VenturesHero";
import VenturesStats from "../sections/Ventures/VenturesStats";
import InvestmentFocus from "../sections/Ventures/InvestmentFocus";
import OurVenture from "../sections/Ventures/OurVenture";
import LeadershipInnovation from "../sections/Ventures/LeadershipInnovation";
import PartnerCTA from "../sections/Home/PartnerCTA/PartnerCTA";
import Footer from "../layout/Footer/Footer";

const Ventures= ()=>{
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
        <VenturesHero />
        <VenturesStats />
        <InvestmentFocus />
        <OurVenture />
        <LeadershipInnovation />
        <PartnerCTA />
        <Footer />
        </>
    );
}
export default Ventures;