import { useEffect } from "react";
import Header from "../layout/Header/Header.jsx";
import ProductsBornHero from "../sections/ProductsBorn/ProductsBornHero/ProductsBornHero.jsx";
import ProductsBornInInnext from "../sections/ProductsBorn/ProductsBornInInnext/ProductsBornInInnext.jsx";
import PartnerCTA from "../sections/Home/PartnerCTA/PartnerCTA.jsx";
import Footer from "../layout/Footer/Footer.jsx";

const ProductsBorn = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        immediate: true,
      });
    }
  }, []);

  return (
    <>
      <Header />
      <ProductsBornHero />
      <ProductsBornInInnext />
      <PartnerCTA />
      <Footer />
    </>
  );
};

export default ProductsBorn;