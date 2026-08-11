import { FiUsers, FiShield } from 'react-icons/fi';
import { BiLeaf, BiBulb, BiRocket } from 'react-icons/bi';
import './DeepBlueExplore.css';

const exploreData = [
  {
    icon: <BiRocket />,
    title: "Emerging Technologies",
    desc: "Exploring AI, Data, Cloud, Blockchain and beyond."
  },
  {
    icon: <BiLeaf />,
    title: "Sustainability & Social Impact",
    desc: "Building solutions that create a positive impact on people and the planet."
  },
  {
    icon: <FiUsers />,
    title: "Future of Work",
    desc: "Reimagining human potential through technology and innovation."
  },
  {
    icon: <FiShield />,
    title: "Trust & Resilience",
    desc: "Strengthening security, privacy and digital resilience for all."
  },
  {
    icon: <BiBulb />,
    title: "Bold Ideas. Real Impact.",
    desc: "Turning bold ideas into tangible solutions that solve real-world problems."
  }
];

const DeepBlueExplore = () => {
  return (
    <section className="pdb-explore-section">
      <div className="container">
        <div className="pdb-explore-header">
          <h2 className="pdb-explore-heading">What we explore</h2>
        </div>

        <div className="pdb-explore-grid">
          {exploreData.map((item, index) => (
            <div className="pdb-explore-card" key={index}>
              <div className="pdb-explore-icon-wrap">
                {item.icon}
              </div>
              <h3 className="pdb-explore-title">{item.title}</h3>
              <p className="pdb-explore-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeepBlueExplore;