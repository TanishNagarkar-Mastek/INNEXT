import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../layout/Header/Header.jsx";
import ProductsBornHero from "../sections/ProductsBorn/ProductsBornHero/ProductsBornHero.jsx";
import ProductsBornInInnext from "../sections/ProductsBorn/ProductsBornInInnext/ProductsBornInInnext.jsx";
import ProductsFilter from "../sections/ProductsBorn/ProductsFilter/ProductsFilter.jsx";
import PartnerCTA from "../sections/Home/PartnerCTA/PartnerCTA.jsx";
import Footer from "../layout/Footer/Footer.jsx";

const ProductsBorn = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      // wait a frame so layout is settled; pin-spacer top aligns the section card in view
      requestAnimationFrame(() => {
        if (window.lenis) window.lenis.scrollTo(target, { immediate: true });
        else target.scrollIntoView();
      });
      return;
    }
    window.scrollTo(0, 0);
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        immediate: true,
      });
    }
  }, [hash]);

  return (
    <>
      <Header />
      <ProductsBornHero />
      <ProductsBornInInnext />
      <ProductsFilter />
      <PartnerCTA />
      <Footer />
    </>
  );
};

export default ProductsBorn;