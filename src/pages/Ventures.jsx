import { useEffect } from "react";
import Header from "../layout/Header/Header";
import VenturesHero from "../sections/Ventures/VenturesHero/VenturesHero.jsx";
import VenturesStats from "../sections/Ventures/VenturesStats/VenturesStats.jsx";
import InvestmentFocus from "../sections/Ventures/InvestmentFocus/InvestmentFocus.jsx";
import OurVenture from "../sections/Ventures/OurVenture/OurVenture.jsx";
import LeadershipInnovation from "../sections/Ventures/LeadershipInnovation/LeadershipInnovation.jsx";
import VenturesBottomCTA from "../sections/Ventures/VenturesBottomCTA/VenturesBottomCTA.jsx";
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
        <VenturesBottomCTA />
        <Footer />
        </>
    );
}
export default Ventures;