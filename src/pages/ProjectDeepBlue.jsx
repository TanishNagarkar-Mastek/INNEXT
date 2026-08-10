import DeepBlueHero from "../sections/ProjectDeepBlue/DeepBlueHero";
import Header from "../layout/Header/Header";
import DeepBlueStats from "../sections/ProjectDeepBlue/DeepBlueStats";
import DeepBlueExplore from "../sections/ProjectDeepBlue/DeepBlueExplore";
import DeepBlueWinners from "../sections/ProjectDeepBlue/DeepBlueWinners";
import DeepBlueJourney from "../sections/ProjectDeepBlue/DeepBlueJourney";
import DeepBlueVoices from "../sections/ProjectDeepBlue/DeepBlueVoices";
import DeepBlueCTA from "../sections/ProjectDeepBlue/DeepBlueCTA";
import Footer from "../layout/Footer/Footer.jsx"

const ProjectDeepBlue = () => {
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