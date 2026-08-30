import "./CEPartners.css";

import nvidiaLogo from "../../../assets/images/Connected-Enterprise/nvidia.png";
import awsLogo from "../../../assets/images/Connected-Enterprise/aws.png";
import EDGELogo from "../../../assets/images/Connected-Enterprise/EDGE.png";
import oracleLogo from "../../../assets/images/Connected-Enterprise/oracle.png";
import siemensLogo from "../../../assets/images/Connected-Enterprise/siemens.png";

// 1. Array ka naam change karke 'partnersData' kar diya
const partnersData = [
  {
    name: "NVIDIA",
    logo: nvidiaLogo,
  },
  {
    name: "AWS",
    logo: awsLogo,
  },
  {
    name: "EDGE",
    logo: EDGELogo,
  },
  {
    name: "Siemens",
    logo: siemensLogo,
  },
  {
    name: "Oracle",
    logo: oracleLogo,
  },
];

// 2. Component ka naam 'CEPartners' kar diya taaki parent properly import kar sake
function CEPartners() {
  return (
    <section className="partners-section">
      <div className="container">
        <h2 className="partners-heading">Innovation Partners
</h2>
        <div className="partners-grid">
          {/* 3. Variables aur mapping ko match kar diya */}
          {partnersData.map((partner, index) => (
            <div className="partner-card" key={index}>
              <img src={partner.logo} alt={partner.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CEPartners;