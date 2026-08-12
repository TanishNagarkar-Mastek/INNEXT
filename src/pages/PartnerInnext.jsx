import { useEffect } from "react";
import Header from "../layout/Header/Header.jsx";
import PartnerHero from "../sections/Partner-Innext/PartnerHero/PartnerHero.jsx";
import BuildingFuture from "../sections/Partner-Innext/BuildingFuture/BuildingFuture.jsx";
import StrategicPartnerships from "../sections/Partner-Innext/StrategicPartnerships/StrategicPartnerships.jsx";
import PartnershipEcosystem from "../sections/Partner-Innext/PartnershipEcosystem/PartnershipEcosystem.jsx";
import TechFocusAreas from "../sections/Partner-Innext/TechFocusAreas/TechFocusAreas.jsx";
import PartnerLogos from "../sections/Partner-Innext/PartnerLogos/PartnerLogos.jsx";
import PartnerCTA from "../sections/Home/PartnerCTA/PartnerCTA.jsx";
import Footer from "../layout/Footer/Footer.jsx";
const PartnerInnext =()=>{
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
    <PartnerHero />
    <BuildingFuture />
    <StrategicPartnerships />
    <PartnershipEcosystem />
    <TechFocusAreas />
    <PartnerLogos />
    <PartnerCTA />
    <Footer />
    </>
  );
}

export default PartnerInnext