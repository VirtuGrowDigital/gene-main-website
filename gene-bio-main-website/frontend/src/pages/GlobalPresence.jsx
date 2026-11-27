import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import GlobalHero from "../components/GlobalHero";
import GlobalStats from "../components/GlobalStats";
import RegionalInfrastructure from "../components/RegionalInfrastructure";
import JoinNetwork from "../components/JoinNetwork";

import SEO from "../components/SEO";

export default function GlobalPresence() {
  return (
    <>
      <SEO
        title="Global Presence | GeneBio Healthcare"
        description="Explore GeneBio Healthcare's global presence, regional infrastructure and distribution network for diagnostic products and IVD solutions."
        canonical="/company/global-presence"
      />

      <Navbar />

      <GlobalHero />

      <GlobalStats />

      <RegionalInfrastructure />

      <JoinNetwork />

      <Footer />
    </>
  );
}