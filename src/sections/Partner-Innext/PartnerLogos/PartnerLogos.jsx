import React from 'react';
import './PartnerLogos.css';

// Apne actual imports yahan rakhna
import syookLogo from '../../../assets/images/PartnerInnext/syook.png';
import maestroLogo from '../../../assets/images/PartnerInnext/maestro.png'; 
import avironixLogo from '../../../assets/images/PartnerInnext/avironix.png';
import niraltekLogo from '../../../assets/images/PartnerInnext/niraltek.png';
import aiPlanetLogo from '../../../assets/images/PartnerInnext/ai-planet.png';
import algorizLogo from '../../../assets/images/PartnerInnext/algoriz.png';
import radiantLogo from '../../../assets/images/PartnerInnext/radiant.png';
import litmusLogo from '../../../assets/images/PartnerInnext/litmus.png';
import livnsenseLogo from '../../../assets/images/PartnerInnext/livnsense.png';
import mayaLogo from '../../../assets/images/PartnerInnext/maya-ai.png';

// 🟢 HAR LOGO MEIN EK CUSTOM CLASS ADD KI HAI
const logos = [
  { id: 1, name: "Syook", src: syookLogo, className: "logo-syook" },
  { id: 2, name: "Maestro", src: maestroLogo, className: "logo-maestro" },
  { id: 3, name: "Avironix", src: avironixLogo, className: "logo-avironix" },
  { id: 4, name: "Niraltek", src: niraltekLogo, className: "logo-niraltek" },
  { id: 5, name: "AI Planet", src: aiPlanetLogo, className: "logo-aiplanet" },
  { id: 6, name: "Algoriz", src: algorizLogo, className: "logo-algoriz" },
  { id: 7, name: "Radiant", src: radiantLogo, className: "logo-radiant" },
  { id: 8, name: "Litmus", src: litmusLogo, className: "logo-litmus" },
  { id: 9, name: "LivNSense", src: livnsenseLogo, className: "logo-livnsense" },
  { id: 10, name: "Maya AI", src: mayaLogo, className: "logo-maya" },
];

const PartnerLogos = () => {
  return (
    <section className="pl-section">
      <div className="pl-carousel-container">
        <div className="pl-carousel-track">
          
          {/* Pehla set */}
          {logos.map((logo) => (
            <div className="pl-logo-slide" key={`first-${logo.id}`}>
              {/* 🟢 BASE CLASS + CUSTOM CLASS DONO LAGAYE */}
              <img src={logo.src} alt={logo.name} className={`pl-base-logo ${logo.className}`} />
            </div>
          ))}
          
          {/* Doosra set */}
          {logos.map((logo) => (
            <div className="pl-logo-slide" key={`second-${logo.id}`}>
              <img src={logo.src} alt={logo.name} className={`pl-base-logo ${logo.className}`} />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default PartnerLogos;