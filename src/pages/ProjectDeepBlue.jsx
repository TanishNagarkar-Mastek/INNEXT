import DeepBlueHero from "../sections/ProjectDeepBlue/DeepBlueHero/DeepBlueHero.jsx";
import { useEffect } from "react";
import Header from "../layout/Header/Header";
import DeepBlueStats from "../sections/ProjectDeepBlue/DeepBlueStats/DeepBlueStats.jsx";
import DeepBlueExplore from "../sections/ProjectDeepBlue/DeepBlueExplore/DeepBlueExplore.jsx";
import DeepBlueWinners from "../sections/ProjectDeepBlue/DeepBlueWinners/DeepBlueWinners.jsx";
import DeepBlueJourney from "../sections/ProjectDeepBlue/DeepBlueJourney/DeepBlueJourney.jsx";
import DeepBlueVoices from "../sections/ProjectDeepBlue/DeepBlueVoices/DeepBlueVoices.jsx";
import DeepBlueCTA from "../sections/ProjectDeepBlue/DeepBlueCTA/DeepBlueCTA.jsx";
import Footer from "../layout/Footer/Footer.jsx"

const ProjectDeepBlue = () => {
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
      <DeepBlueHero />
      <DeepBlueStats />
      <DeepBlueExplore />
      <DeepBlueJourney />
      <DeepBlueVoices />
      <DeepBlueWinners />
      <DeepBlueCTA />
      <Footer />
</>
  );
};

export default ProjectDeepBlue;