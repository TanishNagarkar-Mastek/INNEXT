import { useEffect } from "react";
import Header from "../layout/Header/Header";
import AmbiListenHero from "../sections/AmbiListen/AmbilistenHero/AmbiListenHero";
import AmbiListenCapabilities from "../sections/AmbiListen/AmbiListenCapabilities/AmbiListenCapabilities";
import AmbiListenDemo from "../sections/AmbiListen/AmbiListenDemo/AmbiListenDemo";
import AmbiListenUseCases from "../sections/AmbiListen/AmbiListenUseCases/AmbiListenUseCases";
import AmbiListenHowItWorks from "../sections/AmbiListen/AmbiListenHowItWorks/AmbiListenHowItWorks";
import Footer from "../layout/Footer/Footer";

const AmbiListen = () => {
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
    <AmbiListenHero />
    <AmbiListenCapabilities />
    <AmbiListenDemo />
    <AmbiListenUseCases />
    <AmbiListenHowItWorks />
    <Footer />
    </>)
  }

export default AmbiListen;